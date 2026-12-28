(() => {
  // js/icons.js
  var NS = 'xmlns="http://www.w3.org/2000/svg"';
  function svg(inner, { size = 28, className = "", view = "0 0 24 24" } = {}) {
    return `<span class="ico ${className}" aria-hidden="true"><svg ${NS} width="${size}" height="${size}" viewBox="${view}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`;
  }
  function terrainPng(file, className, size = 28) {
    return `<span class="ico ico-terrain ${className}" aria-hidden="true"><img class="ico-img" src="./img/terrain/${file}.png" alt="" width="${size}" height="${size}" decoding="async" /></span>`;
  }
  function schoolPng(file, className, size = 28) {
    const src = `./img/schools/${file}.webp?v=11`;
    return `<span class="ico ico-school-img ${className}" aria-hidden="true"><img class="ico-img" src="${src}" alt="" width="${size}" height="${size}" decoding="async" /></span>`;
  }
  function actionPng(file, className = "", { width = 72, height = 28 } = {}) {
    return `<span class="ico ico-action ${className}" aria-hidden="true"><img class="ico-img ico-action-img" src="./img/actions/${file}.png" alt="" width="${width}" height="${height}" decoding="async" /></span>`;
  }
  var ACTION_ICON_FILE = {
    schoolTrain: "action-school-train-b",
    trailGold: "action-trail-gold",
    dicePoker: "action-dice-poker",
    cleanPool: "action-clean-pool",
    trashDraw: "action-trash-draw",
    defenseLevel: "action-defense-level",
    alchemyLevel: "action-alchemy-level",
    specialtyLevel: "action-specialty-level",
    attackLevel: "action-attack-level",
    gainElixir: "action-gain-elixir",
    cintraElixir: "action-gain-elixir"
  };
  var GOLD_COIN_IMAGES = [
    "./img/gold/coin-copper.png?v=4",
    "./img/gold/coin-silver.png?v=4",
    "./img/gold/coin-gold.png?v=4"
  ];
  var ACTION_CARD_IMAGE = "./img/cards/hand-card.png?v=4";
  var CARD_ASPECT = 1024 / 623;
  function goldCoinsHtml(count, { size = 30, className = "", hiddenLabel = true, layout = "inline" } = {}) {
    const full = Math.max(0, Number(count) || 0);
    const cap = layout === "stack" ? 12 : 24;
    const n = Math.max(0, Math.min(cap, full));
    const aria = hiddenLabel ? ` aria-label="${full} z\u0142ota"` : "";
    if (n === 0) {
      return `<span class="gold-coins gold-coins--empty ${className}"${aria}></span>`;
    }
    const stack = layout === "stack" ? " gold-coins--stack" : "";
    const stackStyle = layout === "stack" ? ` style="--coin-size:${size}px;--coin-count:${n}"` : "";
    const imgs = Array.from({ length: n }, (_, i) => {
      const src = GOLD_COIN_IMAGES[i % GOLD_COIN_IMAGES.length];
      const zi = layout === "stack" ? ` style="--i:${i};z-index:${i + 1}"` : "";
      return `<img class="gold-coin-img" src="${src}" alt="" width="${size}" height="${size}" decoding="async" loading="lazy" draggable="false"${zi} />`;
    }).join("");
    const more = full > n ? `<span class="gold-coins__more" title="+${full - n}">+${full - n}</span>` : "";
    return `<span class="gold-coins${stack} ${className}"${stackStyle}${aria}>${imgs}${more}</span>`;
  }
  function actionCardsHtml(count, { height = 36, className = "", hiddenLabel = true, layout = "inline" } = {}) {
    const full = Math.max(0, Number(count) || 0);
    const cap = layout === "fan" ? 10 : 10;
    const n = Math.max(0, Math.min(cap, full));
    const aria = hiddenLabel ? ` aria-label="${full} kart na r\u0119ce"` : "";
    if (n === 0) {
      return `<span class="action-cards action-cards--empty ${className}"${aria}></span>`;
    }
    const w = Math.round(height * CARD_ASPECT);
    const mid = (n - 1) / 2;
    const fan2 = layout === "fan" ? " action-cards--fan" : "";
    const stepDeg = n === 1 ? 0 : n === 2 ? 24 : n === 3 ? 21 : n === 4 ? 18 : 15;
    const spreadPx = n === 1 ? 0 : n === 2 ? 10 : n === 3 ? 9 : 8;
    const fanStyle = layout === "fan" ? ` style="--card-h:${height}px;--card-w:${w}px;--n:${n}"` : "";
    const imgs = Array.from({ length: n }, (_, i) => {
      if (layout !== "fan") {
        return `<img class="action-card-img" src="${ACTION_CARD_IMAGE}" alt="" width="${w}" height="${height}" decoding="async" loading="lazy" draggable="false" />`;
      }
      const off = i - mid;
      const rot = (i - mid) * stepDeg;
      const z = 50 - Math.round(Math.abs(off) * 12);
      const spread = off * spreadPx;
      const zi = ` style="--fan-rot:${rot}deg;--fan-x:${spread}px;z-index:${z}"`;
      return `<img class="action-card-img" src="${ACTION_CARD_IMAGE}" alt="" width="${w}" height="${height}" decoding="async" loading="lazy" draggable="false"${zi} />`;
    }).join("");
    const more = full > n ? `<span class="action-cards__more" title="+${full - n}">+${full - n}</span>` : "";
    return `<span class="action-cards${fan2} ${className}"${fanStyle}${aria}>${imgs}${more}</span>`;
  }
  function orderStartResourcesHtml(cards, gold, opts = {}) {
    const cardHeight = opts.cardHeight ?? 148;
    const coinSize = opts.coinSize ?? 56;
    return `<span class="order-res">
    <span class="order-res__pile order-res__pile--cards">
      <span class="order-res__lbl">Karty</span>
      ${actionCardsHtml(cards, { height: cardHeight, layout: "fan" })}
    </span>
    <span class="order-res__pile order-res__pile--gold">
      <span class="order-res__lbl">Z\u0142oto</span>
      ${goldCoinsHtml(gold, { size: coinSize, layout: "stack" })}
    </span>
  </span>`;
  }
  function actionIconHtml(actionKey, opts = {}) {
    const file = ACTION_ICON_FILE[actionKey];
    if (!file) return "";
    const wide = ["schoolTrain", "trailGold", "cleanPool", "trashDraw"].includes(actionKey);
    return actionPng(file, `ico-action-${actionKey}`, {
      width: opts.width ?? (wide ? 110 : 72),
      height: opts.height ?? 32
    });
  }
  var ICO = {
    /** Żeton las — asset Gemini (3 świerki). */
    forest: () => terrainPng("forest", "ico-forest"),
    /** Żeton góry — asset Gemini (szczyty ze śniegiem). */
    mountain: () => terrainPng("mountain", "ico-mountain"),
    /** Żeton woda — asset Gemini (fale). */
    water: () => terrainPng("water", "ico-water"),
    /** Symbol na karcie: las + góry + woda w jednym okręgu (asset Gemini). */
    wild: () => terrainPng("wild", "ico-wild"),
    gold: () => svg(
      `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><path d="M12 8.5v7M9.5 10.5c.6-.7 1.5-1 2.5-1s2 .4 2.5 1M9.5 13.5c.6.7 1.5 1 2.5 1s2-.4 2.5-1"/>`,
      { className: "ico-gold" }
    ),
    shield: () => svg(
      `<path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/>`,
      { className: "ico-shield" }
    ),
    attack: () => svg(
      `<path d="M14.5 4.5l5 5"/><path d="M16 6l2.5 2.5"/><path d="M13 7L6 14l-1.5 5.5L10 18l7-7"/><path d="M9 15l-2 2"/>`,
      { className: "ico-attack" }
    ),
    defense: () => svg(
      `<path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="M9 12l2 2 4-4"/>`,
      { className: "ico-defense" }
    ),
    alchemy: () => svg(
      `<path d="M9 3h6"/><path d="M10 3v4L6 17a4 4 0 004 4h4a4 4 0 004-4l-4-10V3"/><path d="M8.5 14h7"/>`,
      { className: "ico-alchemy" }
    ),
    specialty: () => svg(
      `<path d="M12 3l2.2 4.5L19 8.5l-3.5 3.4.8 4.9L12 14.8 7.7 16.8l.8-4.9L5 8.5l4.8-1L12 3Z"/>`,
      { className: "ico-specialty" }
    ),
    cardBlue: () => svg(
      `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>`,
      { className: "ico-card-blue" }
    ),
    cardRed: () => svg(
      `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 8v8M9 11h6"/>`,
      { className: "ico-card-red" }
    ),
    cardGreen: () => svg(
      `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 14c2-4 6-4 8 0"/><circle cx="12" cy="9" r="1.5"/>`,
      { className: "ico-card-green" }
    ),
    cardYellow: () => svg(
      `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 7v5l3 2"/><circle cx="12" cy="17" r="1"/>`,
      { className: "ico-card-yellow" }
    ),
    cardPurple: () => svg(
      `<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 16c0-3 6-3 6-7a3 3 0 10-6 0"/>`,
      { className: "ico-card-purple" }
    ),
    monster: () => svg(
      `<circle cx="12" cy="10" r="5"/><path d="M8 14c0 3 2.5 5 4 5s4-2 4-5"/><path d="M9 9h.01M15 9h.01"/><path d="M6 7l2 1M18 7l-2 1"/>`,
      { className: "ico-monster" }
    ),
    quest: () => svg(
      `<path d="M8 4h8a2 2 0 012 2v14l-6-3-6 3V6a2 2 0 012-2Z"/><path d="M10 9h4M10 13h3"/>`,
      { className: "ico-quest" }
    ),
    dice: () => svg(
      `<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r="1.2" fill="currentColor" stroke="none"/>`,
      { className: "ico-dice" }
    ),
    move: () => svg(
      `<path d="M5 12h11"/><path d="M12 7l5 5-5 5"/><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/>`,
      { className: "ico-move" }
    ),
    trophy: () => svg(
      `<path d="M8 5h8v3a4 4 0 01-8 0V5Z"/><path d="M8 6H5a2 2 0 002 3"/><path d="M16 6h3a2 2 0 01-2 3"/><path d="M12 12v3"/><path d="M9 20h6"/><path d="M10 17h4v3h-4z"/>`,
      { className: "ico-trophy" }
    ),
    phase1: () => svg(`<circle cx="12" cy="12" r="9"/><path d="M11 8v8"/><path d="M9.5 8H13"/>`, { className: "ico-phase" }),
    phase2: () => svg(
      `<circle cx="12" cy="12" r="9"/><path d="M9 9.5c0-1.5 1.2-2.5 3-2.5s3 1 3 2.5-1.2 2-3 2.5-3 1.2-3 2.5 1.2 2.5 3 2.5 3-1 3-2.5"/>`,
      { className: "ico-phase" }
    ),
    phase3: () => svg(
      `<circle cx="12" cy="12" r="9"/><path d="M9 9.5c.4-1.4 1.5-2.5 3.2-2.5 1.7 0 2.8 1 2.8 2.4S14 12 12.2 12H11"/><path d="M9 14.5c.4 1.4 1.5 2.5 3.2 2.5 1.7 0 2.8-1 2.8-2.4"/>`,
      { className: "ico-phase" }
    ),
    schoolWilk: () => schoolPng("wilk", "ico-school"),
    schoolGryf: () => schoolPng("gryf", "ico-school"),
    schoolNiedzwiedz: () => schoolPng("niedzwiedz", "ico-school"),
    schoolKot: () => schoolPng("kot", "ico-school"),
    schoolZmija: () => schoolPng("zmija", "ico-school"),
    schoolMantikora: () => schoolPng("mantikora", "ico-school"),
    /** Znaki akcji obszarów (Gemini). */
    actionAttack: () => actionPng("action-attack-level", "ico-loc-action", { width: 72, height: 32 }),
    actionDefense: () => actionPng("action-defense-level", "ico-loc-action", { width: 72, height: 32 }),
    actionAlchemy: () => actionPng("action-alchemy-level", "ico-loc-action", { width: 72, height: 32 }),
    actionSpecialty: () => actionPng("action-specialty-level", "ico-loc-action", { width: 72, height: 32 }),
    actionSchool: () => actionPng("action-school-train-b", "ico-loc-action", { width: 110, height: 32 }),
    actionElixir: () => actionPng("action-gain-elixir", "ico-loc-action", { width: 72, height: 32 }),
    actionDice: () => actionPng("action-dice-poker", "ico-loc-action", { width: 56, height: 32 }),
    actionTrail: () => actionPng("action-trail-gold", "ico-loc-action", { width: 110, height: 32 }),
    actionTrash: () => actionPng("action-trash-draw", "ico-loc-action", { width: 110, height: 32 }),
    actionClean: () => actionPng("action-clean-pool", "ico-loc-action", { width: 110, height: 32 }),
    actionQuest: () => actionPng("action-quest-mark", "ico-loc-action", { width: 56, height: 32 }),
    attrAttackPng: () => actionPng("attr-attack", "", { width: 28, height: 28 }),
    attrDefensePng: () => actionPng("attr-defense", "", { width: 28, height: 28 }),
    attrAlchemyPng: () => actionPng("attr-alchemy", "", { width: 28, height: 28 }),
    attrSpecialtyPng: () => actionPng("attr-specialty", "", { width: 28, height: 28 }),
    elixir: () => svg(
      `<path d="M10 3h4"/><path d="M11 3v3.5L7.5 14a4.2 4.2 0 003.8 6h1.4a4.2 4.2 0 003.8-6L13 6.5V3"/><path d="M9 15c1.5 1 4.5 1 6 0"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/>`,
      { className: "ico-elixir" }
    ),
    burn: () => svg(
      `<path d="M12 21c3.5 0 5.5-2.2 5.5-5.2 0-2.6-1.6-4.2-3.2-5.6.2 1.6-.4 2.6-1.3 3.2.1-2.4-1.1-4.4-3.5-6.4 0 2.8-1.2 4.4-2.4 5.6C5.8 14.2 6.5 21 12 21Z"/>`,
      { className: "ico-burn" }
    ),
    discard: () => svg(
      `<rect x="6" y="4" width="12" height="16" rx="2"/><path d="M9 9l6 6M15 9l-6 6"/>`,
      { className: "ico-discard" }
    ),
    fatigue: () => svg(
      `<path d="M5 19h14"/><path d="M8 19V9l4-4 4 4v10"/><path d="M10 13h4M10 16h4"/>`,
      { className: "ico-fatigue" }
    ),
    reputation: () => svg(
      `<circle cx="12" cy="12" r="9"/><path d="M8 14l2.5-5L12 12l1.5-3L16 14"/><path d="M7 17h10"/>`,
      { className: "ico-reputation" }
    ),
    hand: () => svg(
      `<path d="M7 11V8.5a1.5 1.5 0 013 0V11"/><path d="M10 11V7.5a1.5 1.5 0 013 0V11"/><path d="M13 11V8a1.5 1.5 0 013 0v6.5a4.5 4.5 0 01-4.5 4.5H12a5 5 0 01-5-5V12"/><path d="M7 12H5.5A1.5 1.5 0 004 13.5v.5"/>`,
      { className: "ico-hand" }
    )
  };
  var SCHOOL_ICON = {
    wilk: ICO.schoolWilk,
    gryf: ICO.schoolGryf,
    niedzwiedz: ICO.schoolNiedzwiedz,
    kot: ICO.schoolKot,
    zmija: ICO.schoolZmija,
    mantikora: ICO.schoolMantikora
  };
  function chip(iconFn, label) {
    return `<span class="ico-chip">${iconFn()}${label}</span>`;
  }
  function iconsLegendHtml() {
    const row = (items, rowClass = "") => `<div class="ico-legend-row${rowClass ? ` ${rowClass}` : ""}">${items.map(([fn, label, hint]) => {
      const text = hint ? `<div class="ico-legend-text"><strong>${label}</strong><span>${hint}</span></div>` : `<div class="ico-legend-text"><strong>${label}</strong></div>`;
      return `<div class="ico-legend-item"${hint ? ` data-card-hint="${hint.replace(/"/g, "&quot;")}"` : ""}><div class="ico-legend-ico">${fn()}</div>${text}</div>`;
    }).join("")}</div>`;
    return `
    <h3>Teren</h3>
    ${row(
      [
        [ICO.forest, "Las"],
        [ICO.mountain, "G\xF3ry"],
        [ICO.water, "Woda"],
        [ICO.wild, "Uniwersalny"]
      ],
      "ico-legend-row--terrain"
    )}

    <h3>Znaki lokacji</h3>
    <p class="note">Akcje fazy I \u2014 opcjonalne, raz na tur\u0119. Walka z potworem to osobny wyb\xF3r w fazie II.</p>
    ${row([
      [() => `<span class="ico-school-sign">+<img src="./img/actions/attr-attack.png" alt=""><img src="./img/actions/attr-defense.png" alt=""><img src="./img/actions/attr-alchemy.png" alt=""></span>`, "Szko\u0142a", "Z\u0142oto = poziom docelowy \u2192 +1 atak / obrona / alchemia; specjalno\u015B\u0107 tylko we w\u0142asnej szkole."],
      [ICO.actionAttack, "+ Atak", "Atak \u2264 poziom \u2192 +1 atak (Ard Modron)."],
      [ICO.actionDefense, "+ Obrona", "Obrona \u2264 poziom \u2192 +1 obrona (Cidaris)."],
      [ICO.actionAlchemy, "+ Alchemia", "Alchemia \u2264 poziom \u2192 +1 alchemia + eliksir (Ban Ard)."],
      [ICO.actionSpecialty, "+ Specjalno\u015B\u0107", "Specjalno\u015B\u0107 \u2264 poziom \u2192 +1 (Glenmore)."],
      [ICO.actionElixir, "+ Eliksir", "Dobierz 1 eliksir, max 4 (Beauclair, Dhuwod, Cintra)."],
      [ICO.actionDice, "Poker", "Ko\u015Bciany poker z miejscowymi (Novigrad, Loc Ichaer)."],
      [ICO.actionTrail, "Tropienie", "+1 z\u0142oto; opcja 1 z\u0142oto \u2192 zadanie tropienia (Hengfors, Doldeth)."],
      [ICO.actionClean, "Wyzima", "0 z\u0142ota \u2192 +1; mo\u017Cesz spali\u0107 karty z puli (p\u0142omienie)."],
      [ICO.actionTrash, "Vengerberg", "Usu\u0144 1 z r\u0119ki \u2192 kup 1 z puli (koszt \u2264+1)."]
    ])}

    <h3>Atrybuty i zasoby</h3>
    ${row([
      [ICO.attrAttackPng, "Atak", "Dob\xF3r kart w walce"],
      [ICO.attrDefensePng, "Obrona", "+1 obrona \u2192 +1 tarcza"],
      [ICO.attrAlchemyPng, "Alchemia", "Limit eliksir\xF3w w walce"],
      [ICO.attrSpecialtyPng, "Zdolno\u015B\u0107 szko\u0142y", "Raz na walk\u0119; trening tylko w swojej szkole"],
      [ICO.gold, "Z\u0142oto"],
      [ICO.shield, "Tarcza", "Po walce reset do obrony"],
      [ICO.trophy, "Trofeum"],
      [ICO.elixir, "Eliksir", "Max 4"],
      [ICO.dice, "Ko\u015Bci"],
      [ICO.hand, "R\u0119ka", "Limit 7"]
    ])}

    <h3>Karty i reputacja</h3>
    ${row([
      [ICO.burn, "Usu\u0144 z gry", "Do pude\u0142ka na sta\u0142e"],
      [ICO.discard, "Odrzu\u0107", "Na stos odrzuconych"],
      [ICO.fatigue, "Zm\u0119czenie", "Usu\u0144 karty wg toru reputacji"],
      [ICO.reputation, "Reputacja", "4 z walki = wygrana"],
      [ICO.move, "Ruch"],
      [ICO.monster, "Potw\xF3r"],
      [ICO.quest, "Zadanie"]
    ])}

    <h3>Szko\u0142y</h3>
    ${row(
      [
        [ICO.schoolWilk, "Wilk", "Szermierka \xB7 Kaer Morhen"],
        [ICO.schoolGryf, "Gryf", "Magia \xB7 Kaer Seren"],
        [ICO.schoolNiedzwiedz, "Nied\u017Awied\u017A", "Zbroja \xB7 Haern Caduch"],
        [ICO.schoolKot, "Kot", "Szybko\u015B\u0107 \xB7 Stygga"],
        [ICO.schoolZmija, "\u017Bmija", "Zatruta stal \xB7 Gorthur Gvaed"],
        [ICO.schoolMantikora, "Mantikora", "Behelt Nar (#0)"]
      ],
      "ico-legend-row--schools"
    )}
  `;
  }

  // js/sources.js
  var SCHOOLS = [
    { id: "wilk", name: "Szko\u0142a Wilka", short: "Wilk" },
    { id: "gryf", name: "Szko\u0142a Gryfa", short: "Gryf" },
    { id: "niedzwiedz", name: "Szko\u0142a Nied\u017Awiedzia", short: "Nied\u017Awied\u017A" },
    { id: "kot", name: "Szko\u0142a Kota", short: "Kot" },
    { id: "zmija", name: "Szko\u0142a \u017Bmii", short: "\u017Bmija" }
  ];
  var SCHOOL_ID_ALIASES = {
    wolf: "wilk",
    wilk: "wilk",
    griffin: "gryf",
    gryf: "gryf",
    bear: "niedzwiedz",
    niedzwiedz: "niedzwiedz",
    cat: "kot",
    kot: "kot",
    viper: "zmija",
    zmija: "zmija"
  };
  function canonicalSchoolId(schoolId) {
    const raw = String(schoolId || "").trim().toLowerCase();
    if (!raw) return SCHOOLS[0].id;
    if (SCHOOLS.some((s) => s.id === raw)) return raw;
    const mapped = SCHOOL_ID_ALIASES[raw];
    if (mapped && SCHOOLS.some((s) => s.id === mapped)) return mapped;
    return SCHOOLS[0].id;
  }
  var SOURCES = [
    {
      id: "rebel-rules",
      title: "Oficjalna instrukcja PL (Rebel)",
      url: "https://files.rebel.pl/files/instrukcje/Instrukcja_Wiedzmin-Stary-Swiat.pdf",
      kind: "instrukcja",
      notes: "\u0179r\xF3d\u0142o nadrz\u0119dne dla setupu, 3 faz tury, walki, solo."
    },
    {
      id: "rebel-faq",
      title: "Oficjalne FAQ PL v1.0 (jesie\u0144 2023) \u2014 sekcja podstawki",
      url: "https://files.rebel.pl/files/instrukcje/Wiedzmin-FAQ_PL_02-Q4_2023.pdf",
      kind: "faq",
      notes: "Wyja\u015Bnienia: atak, kombinacje, tropy, limit r\u0119ki, kupno w fazie III, tarcza po +obronie."
    },
    {
      id: "yt-ontable",
      title: "On Table \u2014 wideoinstrukcja (rozdzia\u0142y)",
      url: "https://ontable.pl/wiedzmin-stary-swiat%E2%94%82-zasady-gry-%E2%94%82-jak-grac/",
      kind: "youtube-outline",
      notes: "PL: setup 00:22\u201309:20, faza I 10:26\u201320:39, faza II walka/eksploracja/medytacja 21:07\u201346:16, faza III 46:46\u201349:00. Bez dodatk\xF3w w g\u0142\xF3wnej \u015Bcie\u017Cce."
    },
    {
      id: "yt-hkzl",
      title: "YouTube: Wied\u017Amin Stary \u015Awiat | Gra Planszowa (HKzLXVLM53M)",
      url: "https://www.youtube.com/watch?v=HKzLXVLM53M",
      kind: "youtube-transcript-partial",
      notes: "Fragmenty napis\xF3w/opisu: 5 szk\xF3\u0142, 18 lokacji, 3 poziomy potwor\xF3w, start od 3 potwor\xF3w I, zdarzenia nienumerowane tasowaniem, eksploracja miasto/dzikie, karty akcji do ruchu i kombinacji kolor\xF3w w walce, trofea = wygrana."
    },
    {
      id: "yt-fight",
      title: "YouTube: fighting in the old world (Rw3qTgcxuIw)",
      url: "https://www.youtube.com/watch?v=Rw3qTgcxuIw",
      kind: "youtube-transcript-partial",
      notes: "Walka: obra\u017Cenia zrzucaj\u0105 karty z talii potwora; dob\xF3r = atak \xB1 modyfikatory; tarcza/Quen; zdolno\u015Bci potwor\xF3w (np. harpia obni\u017Ca atak w 1. turze)."
    },
    {
      id: "yt-bgs",
      title: "Board Game Shortcut \u2014 How to Play (EN, rozdzia\u0142y)",
      url: "https://boardgamegeek.com/video/572652/the-witcher-old-world/how-to-play-the-witcher-the-old-world-board-game-s",
      kind: "youtube-outline",
      notes: "Setup \u2192 faza I (ruch, poker, szko\u0142y, eliksiry, tropy) \u2192 faza II (eksploracja, medytacja, walka) \u2192 rozstrzygni\u0119cia walk \u2192 faza III i zwyci\u0119stwo. Bez Monster Trail w tym filmie."
    },
    {
      id: "faq-dieneverdies",
      title: "FAQ spo\u0142eczno\u015Bci (The Die Never Dies)",
      url: "https://thedieneverdies.net/faq-the-witcher-old-world/",
      kind: "forum-faq",
      notes: "Must move przed akcj\u0105 startow\u0105; trash/burn = usuni\u0119cie z gry; eliksiry max 4, w walce \u0142\u0105cznie \u2264 alchemii; tarcza \u2264 obrona, po walce reset do obrony; awans gdy wszystkie atrybuty > poziomu."
    },
    {
      id: "reddit-newplayer",
      title: "Reddit r/TheWitcherOldWorld \u2014 pytania nowych graczy",
      url: "https://www.reddit.com/r/TheWitcherOldWorld/comments/14io00u/few_questions_from_new_player/",
      kind: "forum",
      notes: "Obra\u017Cenia: tarcza \u2192 talia wytrzyma\u0142o\u015Bci \u2192 r\u0119ka. Szko\u0142a: koszt = poziom docelowy. Darmowy trening tylko gdy atrybut \u2264 poziomu wied\u017Amina."
    }
  ];
  var RULE_CORRECTIONS = [
    {
      title: "Start tury \u2014 najpierw ruch",
      body: "Instrukcja: na pocz\u0105tku fazy I musisz wykona\u0107 1 obowi\u0105zkowy ruch albo przej\u015B\u0107 do fazy II. Nie zaczynasz tury akcj\u0105 obszaru, na kt\xF3rym ju\u017C stoisz."
    },
    {
      title: "Faza III \u2014 dob\xF3r do 3 (nie do 7)",
      body: "Najpierw odrzucasz do najwy\u017Cej 3 kart, potem dobierasz do 3 na r\u0119ce (\u0142\u0105cznie), potem kupujesz 1 (instrukcja s. 18). Limit 7 to osobny sufit (FAQ Rebel #25)."
    },
    {
      title: "Usuwanie kart \u2260 odrzucenie",
      body: "\u201EUsu\u0144 z gry\u201D / trash / burn / zm\u0119czenie = karta wraca do pude\u0142ka na sta\u0142e. Odrzucenie = na Tw\xF3j stos odrzuconych."
    },
    {
      title: "Limit r\u0119ki 7",
      body: "Poza walk\u0105: je\u015Bli dob\xF3r przekroczy\u0142by 7, najpierw odrzu\u0107 z r\u0119ki tak, by po dobraniu mie\u0107 \u22647 (FAQ Rebel #25). W walce: przy 7 kartach nie dobierasz dalej."
    },
    {
      title: "Faza III \u2014 kupno",
      body: "Koszt karty z puli = odrzucenie kart z r\u0119ki (nie z\u0142oto), wg nadruku \xB1 pole. Kupno obowi\u0105zkowe; FAQ Rebel #26: je\u015Bli obiektywnie nie mo\u017Cesz \u2014 pomijasz."
    },
    {
      title: "Eliksiry",
      body: "Max 4 na stole (niezale\u017Cnie od alchemii). W ca\u0142ej walce mo\u017Cesz zu\u017Cy\u0107 \u0142\u0105cznie tyle eliksir\xF3w, ile wynosi poziom alchemii."
    },
    {
      title: "Tarcza",
      body: "Nigdy powy\u017Cej obrony. Po walce ustaw tarcz\u0119 na poziom obrony. +1 obrona zawsze daje +1 tarcz\u0119 (nawet gdy tarcza by\u0142a 0) \u2014 FAQ #21."
    },
    {
      title: "Szko\u0142a \u2014 koszt treningu",
      body: "Koszt w z\u0142ocie = aktualny poziom atrybutu + 1 (czyli tyle, ile wynosi poziom docelowy). Zdolno\u015B\u0107 specjaln\u0105 rozwijasz tylko w swojej szkole."
    },
    {
      title: "Tropy / \u017Ceton tropu",
      body: "\u017Beton tropu = \u017Ceton obszaru odwr\xF3cony na symbol terenu (po wykonaniu zadania tropienia). Zadanie: najpierw \u017Ceton nazw\u0105 do g\xF3ry + z\u0142oto na nim; po wej\u015Bciu na lokacj\u0119 bierzesz z\u0142oto i odwracasz. Trop \u2192 cz\u0119sto Ty zaczynasz walk\u0119 z tym potworem. Max 1 na rodzaj terenu; konflikt \u2192 stare znika bez z\u0142ota (FAQ #10)."
    },
    {
      title: "Koszt karty z eksploracji",
      body: "Gdy efekt ka\u017Ce wzi\u0105\u0107 kart\u0119 o koszcie X \u2014 liczy si\u0119 koszt nadrukowany, nie pole \u22121/+1 (to tylko faza III) \u2014 FAQ #11."
    },
    {
      title: "Medytacja nie ko\u0144czy gry",
      body: "4. reputacji wygrywa tylko trofeum z walki. Przy 3 reputacjach medytacja daje kart\u0119 i jej zdolno\u015B\u0107, ale bez +reputacji, bez zm\u0119czenia i bez ko\u0144ca gry."
    }
  ];
  function sourcesHtml() {
    const list = SOURCES.map(
      (s) => `
    <li>
      <strong><a href="${s.url}" target="_blank" rel="noopener">${s.title}</a></strong>
      <span class="badge">${s.kind}</span>
      <div>${s.notes}</div>
    </li>`
    ).join("");
    const fixes = RULE_CORRECTIONS.map(
      (f) => `<li><strong>${f.title}</strong><div>${f.body}</div></li>`
    ).join("");
    return `
    <p class="lead">Zasady w poradniku s\u0105 oparte na instrukcji Rebel + FAQ oficjalnym. Poni\u017Cej skr\xF3ty film\xF3w/for\xF3w (tylko podstawka).</p>
    <p class="note">YouTube blokuje bezpo\u015Brednie pobieranie napis\xF3w z serwer\xF3w chmurowych \u2014 w projekcie jest pakiet <code>research/</code> ze spisami rozdzia\u0142\xF3w YT, cytatami z PDF Rebel i FAQ spo\u0142eczno\u015Bci.</p>
    <h3>\u0179r\xF3d\u0142a</h3>
    <ul class="checklist">${list}</ul>
    <h3>Pu\u0142apki i doprecyzowania (zweryfikowane)</h3>
    <ul class="checklist">${fixes}</ul>
    <h3>Faza III \u2014 nie myli\u0107 z limitem 7</h3>
    <p class="tip">Instrukcja s. 18: odrzu\u0107 do najwy\u017Cej <strong>3</strong> kart, mo\u017Cesz odrzuci\u0107 te\u017C wi\u0119cej (s. 33), dobierz do <strong>3</strong> na r\u0119ce (\u0142\u0105cznie), potem kup 1. Limit <strong>7</strong> to sufit (FAQ #25), nie cel doboru w fazie III.</p>
  `;
  }

  // js/pawn-base.js
  function shade(hex, k) {
    const n = parseInt(String(hex).replace("#", ""), 16);
    const ch = (s) => {
      const v = n >> s & 255;
      const o = k < 0 ? v * (1 + k) : v + (255 - v) * k;
      return Math.round(Math.max(0, Math.min(255, o)));
    };
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  }
  var SCHOOL_FIGURES_READY = ["wilk", "gryf", "niedzwiedz", "kot", "zmija", "mantikora"];
  function schoolFigureSrc(schoolId) {
    return SCHOOL_FIGURES_READY.includes(schoolId) ? `./img/pawns/figure/${schoolId}.png` : "./img/pawns/witcher-figure.png";
  }
  function pawnFigureSvg(schoolId, rx = 3, extra = "") {
    const h = rx * 2.25;
    const w = h * 1.4;
    const feet = rx * 0.4 * 0.12;
    return `<image href="${schoolFigureSrc(schoolId)}" x="${(-w / 2).toFixed(2)}" y="${(feet - h).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" preserveAspectRatio="xMidYMax meet" ${extra}/>`;
  }
  var uid = 0;
  function pawnBaseSvg(color, rx = 3, label = "") {
    const ry = rx * 0.4;
    const t = rx * 0.26;
    const f = (v) => Number(v).toFixed(2);
    const id = `pbg${uid++}`;
    const metalTop = "#4a4033";
    const metalSide = "#1d1812";
    const sw = (rx * 0.035).toFixed(3);
    const enamel = shade(color, 0.05);
    const enamelHi = shade(color, 0.55);
    const enamelLo = shade(color, -0.4);
    const badge = label ? `<g transform="translate(0 ${f(ry * 0.98 + t * 0.55)})">
        <circle r="${f(rx * 0.34)}" fill="${shade(color, -0.25)}" stroke="#f6ecd0" stroke-width="${(rx * 0.06).toFixed(3)}"/>
        <text y="${f(rx * 0.11)}" text-anchor="middle" style="font:700 ${f(rx * 0.4)}px var(--font-display),serif;fill:#fff;stroke:rgba(0,0,0,.6);stroke-width:${f(rx * 0.05)}px;paint-order:stroke">${label}</text>
      </g>` : "";
    return `<g class="pawn-base">
    <defs><radialGradient id="${id}" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${shade(color, -0.1)}"/><stop offset="1" stop-color="#0d0b08"/></radialGradient></defs>
    <ellipse cx="0" cy="${f(t + ry * 0.3)}" rx="${f(rx * 1.18)}" ry="${f(ry * 1.25)}" fill="rgba(0,0,0,.45)"/>
    <path d="M${-rx} 0 V${f(t)} A${rx} ${f(ry)} 0 0 0 ${rx} ${f(t)} V0 Z" fill="${metalSide}"/>
    <path d="M${-rx} ${f(t * 0.5)} A${rx} ${f(ry)} 0 0 0 ${rx} ${f(t * 0.5)}" fill="none" stroke="${enamelLo}" stroke-width="${f(t * 0.28)}"/>
    <ellipse cx="0" cy="0" rx="${rx}" ry="${f(ry)}" fill="${metalTop}" stroke="#0d0b08" stroke-width="${sw}"/>
    <ellipse cx="0" cy="0" rx="${f(rx * 0.9)}" ry="${f(ry * 0.9)}" fill="none" stroke="${enamel}" stroke-width="${f(rx * 0.17)}"/>
    <ellipse cx="0" cy="0" rx="${f(rx * 0.9)}" ry="${f(ry * 0.9)}" fill="none" stroke="${enamelHi}" stroke-opacity=".45" stroke-width="${sw}" transform="translate(0 ${f(-rx * 0.05)})"/>
    <ellipse cx="0" cy="${f(rx * 0.01)}" rx="${f(rx * 0.7)}" ry="${f(ry * 0.7)}" fill="url(#${id})" stroke="#0d0b08" stroke-width="${sw}"/>
    <path d="M${f(-rx * 0.8)} ${f(-ry * 0.15)} A${f(rx * 0.82)} ${f(ry * 0.8)} 0 0 1 ${f(rx * 0.1)} ${f(-ry * 0.84)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="${f(rx * 0.04)}" stroke-linecap="round"/>
    ${badge}
  </g>`;
  }
  function pawnBaseStandalone(color, cls = "") {
    return `<svg class="pawn-base-svg ${cls}" viewBox="-3.4 -1.6 6.8 3.6" aria-hidden="true" focusable="false">${pawnBaseSvg(color, 3)}</svg>`;
  }

  // js/tiles.js
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function tileHtml(t) {
    const cls = ["choice", "tile"];
    if (t.disabled) cls.push("choice-disabled");
    if (t.ready) cls.push("choice-meditate-ready");
    if (t.active) cls.push("active");
    if (t.done) cls.push("is-done");
    const attrs = [t.goto ? `data-goto="${t.goto}"` : "", t.data || "", t.disabled ? "disabled" : ""].filter(Boolean).join(" ");
    const art = t.img ? `<span class="tile-art"><img src="${t.img}" alt="" draggable="false" decoding="async" /></span>` : t.icon ? `<span class="tile-art tile-art--icon">${t.icon}</span>` : "";
    return `<button type="button" class="${cls.join(" ")}" ${attrs}>
    ${t.num ? `<span class="tile-num">${t.num}</span>` : ""}
    ${art}
    <strong class="tile-title">${t.title}</strong>
    ${t.cap ? `<span class="tile-cap">${t.cap}</span>` : ""}
  </button>`;
  }
  function tileGridHtml(tiles, { dataChoices = "" } = {}) {
    return `<div class="tile-grid tile-grid--${tiles.length}" ${dataChoices ? `data-choices="${dataChoices}"` : ""}>${tiles.map(tileHtml).join("")}</div>`;
  }
  function moreHtml(summary, inner) {
    return `<details class="tile-more"><summary>${summary}</summary><div class="tile-more-body">${inner}</div></details>`;
  }

  // js/map-data.js
  var TERRAIN = {
    /* Kolory zbliżone do żetonów na fizycznej planszy (las / góry / woda). */
    forest: { id: "forest", label: "Las", color: "#3f6f3a", ink: "#f3efe4" },
    mountain: { id: "mountain", label: "G\xF3ry", color: "#6e737c", ink: "#f3efe4" },
    water: { id: "water", label: "Woda", color: "#3a6ea0", ink: "#f3efe4" },
    wild: { id: "wild", label: "Uniwersalny", color: "#7a6b4a", ink: "#f3efe4" },
    school: { id: "school", label: "Szko\u0142a", color: "#c4a14a", ink: "#1a1814" }
  };
  var LOCATION_ACTION_HINTS = {
    schoolTrain: "Szko\u0142a: zap\u0142a\u0107 z\u0142oto = poziom docelowy (aktualny+1, zwykle 2\u20135) \u2192 +1 atak / obrona / alchemia. Specjalno\u015B\u0107 tylko we w\u0142asnej szkole.",
    trailGold: "Akcja tropienia (opcjonalna): bierzesz +1 z\u0142oto z banku, wybierasz potwora i k\u0142adziesz \u017Ceton obszaru jego terenu z 1 z\u0142otem z banku. Samo wej\u015Bcie nie daje z\u0142ota.",
    dicePoker: "Ko\u015Bciany poker z miejscowymi: 1 z\u0142oto do puli (+2 z banku); gracz po prawej rzuca za miejscowych.",
    cleanPool: "Je\u015Bli masz 0 z\u0142ota \u2192 we\u017A +1 z\u0142oto. Mo\u017Cesz te\u017C spali\u0107 (usun\u0105\u0107 z gry) 1\u20132 karty z puli na polach z p\u0142omieniem.",
    trashDraw: "Usu\u0144 1 kart\u0119 z r\u0119ki z gry \u2192 kup 1 kart\u0119 z odkrytej puli (koszt nowej: \u2264, = albo o 1 wy\u017Cszy od usuni\u0119tej).",
    defenseLevel: "Darmowy trening: obrona \u2264 poziom wied\u017Amina \u2192 +1 obrona (i +1 tarcza).",
    alchemyLevel: "Darmowy trening: alchemia \u2264 poziom wied\u017Amina \u2192 +1 alchemia (przy podniesieniu alchemii zawsze dobierasz 1 eliksir).",
    specialtyLevel: "Darmowy trening: zdolno\u015B\u0107 specjalna \u2264 poziom wied\u017Amina \u2192 +1 specjalno\u015B\u0107.",
    attackLevel: "Darmowy trening: atak \u2264 poziom wied\u017Amina \u2192 +1 atak.",
    gainElixir: "Dobierz 1 kart\u0119 eliksiru (limit 4 przy sobie).",
    cintraElixir: "Dobierz 1 kart\u0119 eliksiru (limit 4 przy sobie)."
  };
  var LOCATIONS = [
    {
      id: "kaer-seren",
      name: "Kaer Seren",
      number: 1,
      terrain: "water",
      school: "gryf",
      x: 18.1,
      y: 12.2,
      actionKey: "schoolTrain"
    },
    {
      id: "hengfors",
      name: "Hengfors",
      number: 2,
      terrain: "mountain",
      x: 46.8,
      y: 12.9,
      actionKey: "trailGold"
    },
    {
      id: "kaer-morhen",
      name: "Kaer Morhen",
      number: 3,
      terrain: "mountain",
      school: "wilk",
      x: 84.3,
      y: 8.3,
      actionKey: "schoolTrain"
    },
    {
      id: "ban-ard",
      name: "Ban Ard",
      number: 4,
      terrain: "water",
      x: 84.3,
      y: 23,
      actionKey: "alchemyLevel"
    },
    {
      id: "cidaris",
      name: "Cidaris",
      number: 5,
      terrain: "water",
      x: 14,
      y: 29,
      actionKey: "defenseLevel"
    },
    {
      id: "novigrad",
      name: "Novigrad",
      number: 6,
      terrain: "forest",
      x: 28.3,
      y: 24.8,
      actionKey: "dicePoker"
    },
    {
      id: "wyzima",
      name: "Wyzima",
      number: 7,
      terrain: "forest",
      x: 44.7,
      y: 27.4,
      actionKey: "cleanPool"
    },
    {
      id: "vengerberg",
      name: "Vengerberg",
      number: 8,
      terrain: "forest",
      x: 74,
      y: 34,
      actionKey: "trashDraw"
    },
    {
      id: "cintra",
      name: "Cintra",
      number: 9,
      terrain: "mountain",
      x: 18.1,
      y: 43,
      actionKey: "cintraElixir"
    },
    {
      id: "haern-caduch",
      name: "Haern Caduch",
      number: 10,
      terrain: "forest",
      school: "niedzwiedz",
      x: 44.7,
      y: 48.6,
      actionKey: "schoolTrain"
    },
    {
      id: "beauclair",
      name: "Beauclair",
      number: 11,
      terrain: "mountain",
      x: 76.1,
      y: 49.4,
      actionKey: "gainElixir"
    },
    {
      id: "glenmore",
      name: "Glenmore",
      number: 12,
      terrain: "water",
      x: 24.2,
      y: 57.3,
      actionKey: "specialtyLevel"
    },
    {
      id: "doldeth",
      name: "Doldeth",
      number: 13,
      terrain: "mountain",
      x: 25.6,
      y: 71.5,
      actionKey: "trailGold"
    },
    {
      id: "loc-ichaer",
      name: "Loc Ichaer",
      number: 14,
      terrain: "water",
      x: 53.6,
      y: 66.7,
      actionKey: "dicePoker"
    },
    {
      id: "gorthur-gvaed",
      name: "Gorthur Gvaed",
      number: 15,
      terrain: "water",
      school: "zmija",
      x: 91.1,
      y: 59.5,
      actionKey: "schoolTrain"
    },
    {
      id: "dhuwod",
      name: "Dhuwod",
      number: 16,
      terrain: "forest",
      x: 38,
      y: 74.5,
      actionKey: "gainElixir"
    },
    {
      id: "stygga",
      name: "Stygga",
      number: 17,
      terrain: "forest",
      school: "kot",
      x: 69,
      y: 73.5,
      actionKey: "schoolTrain"
    },
    {
      id: "ard-modron",
      name: "Ard Modron",
      number: 18,
      terrain: "mountain",
      x: 87.7,
      y: 74.5,
      actionKey: "attackLevel"
    },
    {
      id: "behelt-nar",
      name: "Behelt Nar",
      number: 0,
      terrain: "wild",
      school: "mantikora",
      x: 91.5,
      y: 43.8,
      actionKey: "schoolTrain"
    }
  ];
  var ROADS = (() => {
    const pairs = [
      // 0 Behelt Nar
      ["behelt-nar", "vengerberg"],
      ["behelt-nar", "ban-ard"],
      ["behelt-nar", "beauclair"],
      ["behelt-nar", "gorthur-gvaed"],
      // 1 Kaer Seren
      ["kaer-seren", "cintra"],
      ["kaer-seren", "cidaris"],
      ["kaer-seren", "novigrad"],
      ["kaer-seren", "hengfors"],
      // 2 Hengfors
      ["hengfors", "novigrad"],
      ["hengfors", "wyzima"],
      ["hengfors", "kaer-morhen"],
      // 3 Kaer Morhen
      ["kaer-morhen", "wyzima"],
      ["kaer-morhen", "ban-ard"],
      // 4 Ban Ard
      ["ban-ard", "vengerberg"],
      ["ban-ard", "wyzima"],
      // 5 Cidaris
      ["cidaris", "cintra"],
      ["cidaris", "novigrad"],
      // 6 Novigrad
      ["novigrad", "cintra"],
      ["novigrad", "wyzima"],
      // 7 Wyzima
      ["wyzima", "cintra"],
      ["wyzima", "vengerberg"],
      ["wyzima", "beauclair"],
      ["wyzima", "haern-caduch"],
      // 8 Vengerberg
      ["vengerberg", "beauclair"],
      // 9 Cintra
      ["cintra", "glenmore"],
      ["cintra", "haern-caduch"],
      // 10 Haern Caduch
      ["haern-caduch", "glenmore"],
      ["haern-caduch", "loc-ichaer"],
      ["haern-caduch", "beauclair"],
      // 11 Beauclair
      ["beauclair", "loc-ichaer"],
      ["beauclair", "ard-modron"],
      ["beauclair", "gorthur-gvaed"],
      // 12 Glenmore
      ["glenmore", "doldeth"],
      ["glenmore", "loc-ichaer"],
      // 13 Doldeth
      ["doldeth", "loc-ichaer"],
      ["doldeth", "dhuwod"],
      // 14 Loc Ichaer
      ["loc-ichaer", "dhuwod"],
      ["loc-ichaer", "stygga"],
      ["loc-ichaer", "ard-modron"],
      ["loc-ichaer", "gorthur-gvaed"],
      // 15 Gorthur Gvaed
      ["gorthur-gvaed", "ard-modron"],
      // 16 Dhuwod
      ["dhuwod", "stygga"],
      // 17 Stygga
      ["stygga", "ard-modron"]
    ];
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const [a, b] of pairs) {
      const key = a < b ? `${a}|${b}` : `${b}|${a}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push([a, b]);
    }
    return out;
  })();
  var ROAD_FORKS = [
    { id: "f-jezioro", members: ["kaer-seren", "hengfors", "novigrad"], w: [0.34, 0.4, 0.26] },
    { id: "f-novigrad", members: ["novigrad", "wyzima", "cintra"], w: [0.42, 0.33, 0.25] },
    { id: "f-morhen", members: ["wyzima", "kaer-morhen", "ban-ard"], w: [0.2, 0.38, 0.42] },
    { id: "f-vengerberg-e", members: ["vengerberg", "ban-ard", "behelt-nar"], w: [0.3, 0.35, 0.35] },
    { id: "f-vengerberg-s", members: ["vengerberg", "beauclair", "behelt-nar"], w: [0.3, 0.3, 0.4] },
    { id: "f-glenmore", members: ["cintra", "glenmore", "haern-caduch"], w: [0.35, 0.25, 0.4] },
    { id: "f-stygga", members: ["dhuwod", "loc-ichaer", "stygga"], w: [0.18, 0.42, 0.4] },
    { id: "f-skrzyzowanie", members: ["beauclair", "loc-ichaer", "gorthur-gvaed"], w: [0.42, 0.28, 0.3] }
  ];
  var ARD_FORK = { id: "f-ard", from: "f-skrzyzowanie", to: "ard-modron", t: 0.78 };
  var SEA_ROUTES = [
    ["kaer-seren", "novigrad"],
    ["kaer-seren", "cidaris"],
    ["kaer-seren", "cintra"],
    ["cidaris", "cintra"]
  ];
  var SEA_ONLY = [
    ["kaer-seren", "cidaris"],
    ["kaer-seren", "cintra"]
  ];
  var SCHOOL_START = {
    wilk: "kaer-morhen",
    gryf: "kaer-seren",
    niedzwiedz: "haern-caduch",
    kot: "stygga",
    zmija: "gorthur-gvaed",
    mantikora: "behelt-nar"
  };
  function locById(id) {
    return LOCATIONS.find((l) => l.id === id);
  }
  function schoolStartId(schoolId) {
    return SCHOOL_START[schoolId] || null;
  }
  function isSchoolLocationId(locId) {
    const loc = locById(locId);
    return Boolean(loc?.school && loc.school !== "mantikora");
  }
  function placeAtSchool(player, { force = false } = {}) {
    if (!player) return null;
    const start = schoolStartId(player.schoolId);
    if (!start) return null;
    if (force || !player.locationId || isSchoolLocationId(player.locationId) || player.locationId === schoolStartId(player._prevSchoolId)) {
      player.locationId = start;
    }
    return start;
  }
  function neighborsOf(id) {
    const out = [];
    for (const [a, b] of ROADS) {
      if (a === id) out.push(b);
      else if (b === id) out.push(a);
    }
    return out;
  }
  function actionHintFor(loc) {
    if (!loc?.actionKey) return "";
    return LOCATION_ACTION_HINTS[loc.actionKey] || "";
  }
  var FATIGUE_ON_REP = { 1: 1, 2: 2, 3: 3, 4: 0 };
  var GOLD_VS_WITCHER_BY_REP = { 0: 1, 1: 2, 2: 3, 3: 3 };
  function fatigueForReputation(rep) {
    return FATIGUE_ON_REP[rep] ?? 0;
  }

  // js/board-geometry.js
  var BOARD = {
    wilk: { w: 1797, h: 761, slots: [[759, 587], [925, 588], [1093, 587], [1262, 586]], level: [655, 588], shield: [84, 588] },
    gryf: { w: 1776, h: 755, slots: [[748, 584], [912, 584], [1078, 584], [1244, 584]], level: [647, 585], shield: [81, 583] },
    kot: { w: 1784, h: 744, slots: [[739, 586], [902, 586], [1067, 587], [1231, 586]], level: [639, 586], shield: [79, 585] },
    zmija: { w: 1790, h: 755, slots: [[753, 584], [918, 583], [1085, 583], [1252, 582]], level: [651, 584], shield: [82, 585] },
    niedzwiedz: { w: 1797, h: 761, slots: [[751, 595], [918, 595], [1086, 595], [1254, 595]], level: [649, 594], shield: [76, 594] }
  };
  var ROW_STEP = 96.6;
  var SHIELD_ZERO_DY = 81;
  var ATTR_ORDER = ["attack", "defense", "alchemy", "specialty"];
  function attrPos(sid, attrId, value) {
    const g = BOARD[sid] || BOARD.niedzwiedz;
    const i = Math.max(0, ATTR_ORDER.indexOf(attrId));
    const [x, y] = g.slots[i];
    return [x, y - (Math.max(1, Math.min(5, value)) - 1) * ROW_STEP];
  }
  function levelPos(sid, value) {
    const g = BOARD[sid] || BOARD.niedzwiedz;
    return [g.level[0], g.level[1] - (Math.max(1, Math.min(5, value)) - 1) * ROW_STEP];
  }
  function shieldPos(sid, n) {
    const g = BOARD[sid] || BOARD.niedzwiedz;
    const [x, y] = g.shield;
    return [x, n <= 0 ? y + SHIELD_ZERO_DY : y - (n - 1) * ROW_STEP];
  }

  // js/player-console.js
  var SCHOOL_BACKS = { niedzwiedz: "./img/cards/action/niedzwiedz-back.png" };
  var SCHOOL_FACES = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `./img/cards/action/niedzwiedz/card-0${n}.png`) };
  var FALLBACK_FACES = ["koszt-0-1", "koszt-0-2", "koszt-0-3", "koszt-0-4", "koszt-1-1"].map((n) => `./img/cards/action/by-cost/${n}.png`);
  var COMMON_BACK = "./img/cards/action/common-back.png";
  var SCHOOL_COLOR = { wilk: "#a9b0b8", gryf: "#e0a82a", kot: "#4f6f93", niedzwiedz: "#c0392f", zmija: "#3f8f4c", mantikora: "#d9772b" };
  var ATTR = ["atak", "obrona", "alchemia", "specjalno\u015B\u0107"];
  var schoolLoc = (sid) => LOCATIONS.find((l) => l.school === sid) || LOCATIONS.find((l) => l.school === "wilk");
  var MAP_IMG = "./img/map/mapa-komputer.webp";
  function esc2(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  var logo = (sid) => `./img/schools/${sid}.webp`;
  function mapCrop(vb, inner) {
    return `<svg class="pc-mapsvg" viewBox="${vb.join(" ")}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><image href="${MAP_IMG}" x="0" y="0" width="100" height="85"/>${inner}</svg>`;
  }
  function repCropHtml(sid) {
    const cx = 4.4;
    const spots = [0, 1, 2, 3, 4].map((n) => {
      const cy = 80.6 - n * 5.05;
      return `<circle cx="${cx}" cy="${cy}" r="2.1" class="pc-spot${n === 0 ? " is-zero" : ""}"/><text x="${cx + 3.4}" y="${cy + 0.9}" class="pc-spot-n">${n}</text>`;
    }).join("");
    return mapCrop([0, 56, 18, 29], `${spots}<g class="pc-piece pc-piece--rep"><image href="./img/tokens/reputation/${sid}.png" x="${cx - 2}" y="${80.6 - 2}" width="4" height="4"/></g>`);
  }
  function areaCropHtml(sid) {
    const loc = schoolLoc(sid);
    const { x, y } = loc;
    const w = 26, h = 20;
    const vx = Math.min(100 - w, Math.max(0, x - w / 2));
    const vy = Math.min(85 - h, Math.max(0, y - h / 2));
    const col = SCHOOL_COLOR[sid] || "#b8923e";
    const label = `${loc.name} ${loc.number}`;
    const lw = Math.max(9, label.length * 1.15 + 5);
    const W = 5.6;
    return mapCrop(
      [vx, vy, w, h],
      `<circle cx="${x}" cy="${y}" r="3.3" class="pc-area"/>
     <g transform="translate(${Math.min(vx + w - lw - 0.4, Math.max(vx + 0.4, x - lw / 2))} ${Math.min(vy + h - 3.7, y + 4.4)})"><rect width="${lw}" height="3.3" rx="1.6" fill="rgba(20,14,6,.88)" stroke="#e7cf88" stroke-width=".2"/><image href="${logo(sid)}" x=".35" y=".25" width="2.8" height="2.8"/><text x="3.6" y="2.3" class="pc-area-t">${esc2(label)}</text></g>
     <g class="pc-piece pc-piece--fig"><g transform="translate(${x} ${y + 0.4})">${pawnBaseSvg(col, W * 0.4)}${pawnFigureSvg(sid, W * 0.4)}</g></g>`
    );
  }
  function playerConsoleHtml({ who, sid, schoolName, prepNumber, playerCount, isFirst, gold, cards, schoolTrophies, solo = false }) {
    const g = BOARD[sid] || BOARD.niedzwiedz;
    const col = SCHOOL_COLOR[sid] || "#b8923e";
    const pct2 = (v, t) => `${(v / t * 100).toFixed(2)}%`;
    const at = ([x, y]) => `left:${pct2(x, g.w)};top:${pct2(y, g.h)}`;
    const steps = [
      { id: "board", label: "Planszetka", hint: "Po\u0142\xF3\u017C planszetk\u0119 swojej szko\u0142y poziomo przed sob\u0105." },
      { id: "rep", label: "Figurka i reputacja", hint: "Na planszy g\u0142\xF3wnej: \u017Ceton reputacji szko\u0142y na najni\u017Csze pole toru (0, na dole po lewej) i figurk\u0119 na podstawce w kolorze szko\u0142y na obszarze swojej szko\u0142y." },
      { id: "cubes", label: "Znaczniki", hint: "Znaczniki w kolorze szko\u0142y: 5 sze\u015Bcianik\xF3w po 1 na najni\u017Cszym polu (I) ka\u017Cdego atrybutu i poziomu, a drewnian\u0105 tarcz\u0119 na \u201E1\u201D przy portrecie (jedno pole nad 0)." },
      ...schoolTrophies > 0 ? [{ id: "trophies", label: "Trofea", hint: `Trofea szko\u0142y: ${schoolTrophies} (tylu masz przeciwnik\xF3w), zakryte, wsuni\u0119te pod g\xF3rn\u0105 kraw\u0119d\u017A planszetki.` }] : [],
      { id: "deck", label: "Talia", hint: `Potasuj 10 kart szko\u0142y, ${cards} we\u017A na r\u0119k\u0119, reszt\u0119 (${10 - cards}) po\u0142\xF3\u017C zakryt\u0105 po lewej planszetki.` },
      { id: "cards", label: "Z\u0142oto i r\u0119ka", hint: `We\u017A ${gold} z\u0142ota (nad prawym rogiem planszetki) i ${cards} kart na r\u0119k\u0119 (wachlarz po prawej).` }
    ];
    const deckN = 10 - cards;
    const back2 = SCHOOL_BACKS[sid] || COMMON_BACK;
    const faces2 = SCHOOL_FACES[sid] || FALLBACK_FACES;
    const cubeAt = (p, i, lvl) => `<i class="pc-cube${lvl ? " pc-cube--lvl" : ""}" title="${lvl ? "poziom" : ATTR[i]} I" style="${at(p)};--k:${i}"></i>`;
    const cubes = g.slots.map((p, i) => cubeAt(p, i, false)).join("") + cubeAt(g.level, 4, true);
    const trophies = Array.from({ length: schoolTrophies }, (_, i) => `<span class="pc-trophy" style="--i:${i};--n:${schoolTrophies}"><img src="./img/trophy-cards/back-${sid}.webp" alt="" /></span>`).join("");
    const hand = Array.from({ length: cards }, (_, i) => `<img src="${faces2[i % faces2.length]}" style="--i:${i};--n:${cards}" alt="" />`).join("");
    const coins = Array.from({ length: gold }, (_, i) => `<img src="./img/gold/coin-gold.png" style="--i:${i}" alt="" />`).join("");
    const chips = steps.map((s, i) => `<button type="button" class="pc-chip" data-pc-step="${s.id}" data-hint="${esc2(s.hint)}" aria-label="${i + 1}. ${s.label}"><b>${i + 1}</b><span>${s.label}</span></button>`).join("");
    return `
  <div class="pc" style="--pc-col:${col};--ratio:${(g.w / g.h).toFixed(4)}" data-pc-steps="${steps.map((s) => s.id).join(",")}" data-view="table">
    <header class="pc-head">
      <img class="pc-head__medal" src="${logo(sid)}" alt="" />
      <div class="pc-head__who"><strong>Uk\u0142ada: ${who}</strong><span>${esc2(schoolName)}${solo ? " \xB7 solo" : ` \xB7 ${prepNumber}. z ${playerCount}${isFirst ? " (pierwszy gracz ostatni)" : ""}`}</span></div>
      <nav class="pc-chips" aria-label="Kolejno\u015B\u0107 uk\u0142adania">${chips}</nav>
      <button type="button" class="pc-viewbtn" data-pc-view aria-label="Prze\u0142\u0105cz st\xF3\u0142 / plansza g\u0142\xF3wna">Mapa</button>
    </header>
    <div class="pc-stage">
      <div class="pc-table">
        <div class="pc-left">
          <div class="pc-pile pc-pile--discard"><span class="pc-pile__cap">Odrzucone<br><b>0</b></span></div>
          <div class="pc-pile pc-pile--deck" data-pc-piece="deck"><span class="pc-deck">${[0, 1, 2, 3].map((i) => `<img src="${back2}" style="--i:${i}" alt="" />`).join("")}</span><span class="pc-pile__cap"><b>${deckN}</b> kart${solo ? "" : ""}</span></div>
        </div>
        <div class="pc-mid">
          <div class="pc-top">
            <div class="pc-trophies" data-pc-piece="trophies">${trophies}</div>
            <div class="pc-gold" data-pc-piece="cards">${coins}<b>${gold}</b></div>
          </div>
          <div class="pc-board" data-pc-piece="board">
            <img class="pc-board__img" src="./img/planszetki/${sid}.jpg" alt="Planszetka szko\u0142y" decoding="async" />
            <div class="pc-board__pieces">
              <div class="pc-cubes" data-pc-piece="cubes">${cubes}</div>
              <i class="pc-shield" data-pc-piece="cubes" style="${at(g.shield)}"></i>
            </div>
          </div>
        </div>
        <div class="pc-right">
          <div class="pc-hand" data-pc-piece="cards">${hand}</div>
        </div>
      </div>
      <div class="pc-mapview">
        <figure class="pc-mapfig" data-pc-piece="rep"><div class="pc-mapfig__map pc-mapfig__map--rep">${repCropHtml(sid)}</div><figcaption>Tor reputacji: \u017Ceton na <b>0</b></figcaption></figure>
        <figure class="pc-mapfig" data-pc-piece="rep"><div class="pc-mapfig__map pc-mapfig__map--area">${areaCropHtml(sid)}</div><figcaption>Obszar szko\u0142y: figurka na podstawce w kolorze szko\u0142y</figcaption></figure>
      </div>
    </div>
    <footer class="pc-foot"><p class="pc-hint" aria-live="polite"></p><button type="button" class="pc-ok" data-pc-ok>Po\u0142o\u017Cone \u2713</button></footer>
  </div>`;
  }
  function bindPlayerConsole(root2) {
    const pc = root2.querySelector(".pc");
    if (!pc) return;
    const ids = pc.dataset.pcSteps.split(",");
    const hints = {};
    pc.querySelectorAll(".pc-chip").forEach((c) => hints[c.dataset.pcStep] = c.dataset.hint);
    const done = /* @__PURE__ */ new Set();
    const hint = pc.querySelector(".pc-hint");
    let manual = null;
    const next2 = () => ids.find((id) => !done.has(id));
    let trophyShown = false;
    const paint = () => {
      const n = next2();
      pc.classList.toggle("pc--ready", !n);
      pc.querySelectorAll(".pc-chip").forEach((c) => {
        const id = c.dataset.pcStep;
        c.classList.toggle("is-done", done.has(id));
        c.classList.toggle("is-next", id === n);
      });
      ids.forEach((id) => pc.classList.toggle(`pc--has-${id}`, done.has(id)));
      pc.dataset.pcNext = n || "";
      pc.querySelectorAll("[data-pc-piece]").forEach((el) => el.classList.toggle("is-next", el.dataset.pcPiece === n));
      pc.dataset.view = manual || (n === "rep" ? "map" : "table");
      hint.textContent = n ? hints[n] : "Wszystko le\u017Cy na swoim miejscu \u2014 mo\u017Cesz i\u015B\u0107 dalej.";
      pc.querySelector("[data-pc-ok]").hidden = !n;
      const nb = root2.querySelector("#next, #to-turn");
      nb?.classList.toggle("pc-go", !n);
      nb?.classList.toggle("pc-wait", !!n);
      if (n === "trophies" && !trophyShown && pc.dataset.view !== "map") {
        trophyShown = true;
        requestAnimationFrame(() => flyTrophies(pc));
      }
      if (n !== "trophies") trophyShown = false;
    };
    pc.addEventListener("click", (e) => {
      if (e.target.closest("[data-pc-view]")) {
        manual = (manual || pc.dataset.view) === "map" ? "table" : "map";
        paint();
        return;
      }
      manual = null;
      if (e.target.closest("[data-pc-ok]")) {
        const n = next2();
        if (n) done.add(n);
        paint();
        return;
      }
      const el = e.target.closest("[data-pc-step]");
      if (el) {
        const id = el.dataset.pcStep;
        if (done.has(id)) done.delete(id);
        else done.add(id);
        paint();
      }
    });
    paint();
  }
  function flyTrophies(pc) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...pc.querySelectorAll(".pc-trophy")];
    const stage = pc.querySelector(".pc-stage");
    if (!cards.length || !stage || pc.dataset.view === "map") return;
    pc.querySelector(".pc-showcase")?.remove();
    const sr = stage.getBoundingClientRect();
    cards.forEach((c) => {
      c.style.animation = "none";
      c.style.translate = "0 0";
    });
    const targets = cards.map((c) => c.getBoundingClientRect());
    const h = Math.min(sr.height * 0.62, 420);
    const w = h * (400 / 565);
    const gap = w * 0.12;
    const total = cards.length * w + (cards.length - 1) * gap;
    const layer = document.createElement("div");
    layer.className = "pc-showcase";
    layer.innerHTML = `<p class="pc-showcase__cap">Trofea szko\u0142y: ${cards.length} (zakryte)</p>`;
    cards.forEach((c) => c.style.setProperty("visibility", "hidden"));
    const clones = cards.map((c, i) => {
      const el = c.cloneNode(true);
      el.removeAttribute("style");
      Object.assign(el.style, { position: "absolute", width: `${w}px`, left: `${(sr.width - total) / 2 + i * (w + gap)}px`, top: `${(sr.height - h) / 2}px`, opacity: 1, transform: "none", translate: "0 0", bottom: "auto", visibility: "visible", transition: "none" });
      layer.appendChild(el);
      return el;
    });
    stage.appendChild(layer);
    const HOLD = 1300;
    clones.forEach((el, i) => {
      const t = targets[i];
      const L = parseFloat(el.style.left), T = parseFloat(el.style.top);
      const dx = t.left - sr.left - L, dy = t.top - sr.top - T, k = t.width / w;
      el.style.transformOrigin = "0 0";
      el.animate(
        [{ transform: "translateY(14%)", opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 350, easing: "ease-out" }
      );
      const a = el.animate(
        [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${dx}px,${dy}px) scale(${k})` }],
        { duration: 750, delay: HOLD + i * 120, easing: "cubic-bezier(.5,0,.2,1)", fill: "forwards" }
      );
      a.onfinish = () => {
        cards[i].style.removeProperty("visibility");
        cards[i].style.removeProperty("animation");
        cards[i].style.removeProperty("translate");
        el.remove();
        if (!layer.querySelector(".pc-trophy")) layer.remove();
      };
    });
    setTimeout(() => layer.querySelector(".pc-showcase__cap")?.remove(), HOLD);
    setTimeout(() => layer.remove(), HOLD + 750 + cards.length * 120 + 200);
  }

  // js/school-trophy-prep.js
  var TROPHY_BACK_FALLBACK = "./img/trophies/school/niedzwiedz-back.png";
  var TROPHY_BACKS_AVAILABLE = /* @__PURE__ */ new Set(["niedzwiedz"]);
  function schoolTrophyBackSrc(schoolId) {
    const id = canonicalSchoolId(schoolId);
    return TROPHY_BACKS_AVAILABLE.has(id) ? `./img/trophies/school/${id}-back.png` : TROPHY_BACK_FALLBACK;
  }
  var POOL_SIZE = 4;
  var TROPHY_PICK_ROMAN = ["I", "II", "III", "IV"];
  function trophyPickRoman(pickCount) {
    return TROPHY_PICK_ROMAN[pickCount - 1] ?? String(pickCount);
  }
  function trophyTitle(pickCount) {
    const r = trophyPickRoman(pickCount);
    if (pickCount === 1) return `${r} karta trofeum`;
    return `${r} karty trofeum`;
  }
  function trophyInsertPhrase(pickCount) {
    if (pickCount === 1) return "W\u0142\xF3\u017C 1 kart\u0119";
    return `W\u0142\xF3\u017C ${pickCount} karty`;
  }
  function trophyRestPhrase(restToBox) {
    if (restToBox <= 0) return "";
    if (restToBox === 1) return " Pozosta\u0142\u0105 kart\u0119 schowaj do pude\u0142ka.";
    return ` Pozosta\u0142e ${restToBox} karty schowaj do pude\u0142ka.`;
  }
  function schoolTrophyPrepScenario(playerCount) {
    const n = Math.min(5, Math.max(2, Number(playerCount) || 2));
    const opponents = n - 1;
    const pickCount = opponents;
    const restToBox = POOL_SIZE - pickCount;
    const insertPart = trophyInsertPhrase(pickCount);
    const instruction = `Potasuj 4 karty trofeum. ${insertPart} w g\xF3rn\u0105 cz\u0119\u015B\u0107 planszetki po lewej stronie (jedna na drug\u0105).` + trophyRestPhrase(restToBox);
    return {
      playerCount: n,
      opponents,
      pickCount,
      poolSize: POOL_SIZE,
      restToBox,
      title: trophyTitle(pickCount),
      instruction
    };
  }

  // js/content.js
  var PLAYER_BOARD_SCAN_SRC = "./img/setup/planszetka-gracza.png";
  var PLAYER_BOARD_MAT_SRC = "./img/setup/planszetka-mat.png";
  var PLAYER_BOARD_POLA_SRC = "./img/setup/planszetka-pola.png";
  var START_RESOURCES = {
    1: [{ cards: 5, gold: 3 }],
    2: [
      { cards: 3, gold: 2 },
      { cards: 5, gold: 4 }
    ],
    3: [
      { cards: 3, gold: 2 },
      { cards: 4, gold: 4 },
      { cards: 5, gold: 6 }
    ],
    4: [
      { cards: 2, gold: 4 },
      { cards: 3, gold: 5 },
      { cards: 4, gold: 6 },
      { cards: 5, gold: 7 }
    ],
    5: [
      { cards: 2, gold: 5 },
      { cards: 3, gold: 5 },
      { cards: 4, gold: 5 },
      { cards: 4, gold: 7 },
      { cards: 5, gold: 7 }
    ]
  };
  var PLAYER_LABELS = [
    "Pierwszy gracz",
    "Drugi gracz",
    "Trzeci gracz",
    "Czwarty gracz",
    "Pi\u0105ty gracz"
  ];
  var SOLO_POKER_TABLE = `
  <table class="table">
    <thead><tr><th>Uk\u0142ad</th><th>Nagroda z banku</th></tr></thead>
    <tbody>
      <tr><td>Para</td><td>0 z\u0142ota</td></tr>
      <tr><td>Dwie pary</td><td>1 z\u0142oto</td></tr>
      <tr><td>Tr\xF3jka</td><td>2 z\u0142ota</td></tr>
      <tr><td>Ma\u0142y strit</td><td>3 z\u0142ota</td></tr>
      <tr><td>Du\u017Cy strit</td><td>3 z\u0142ota</td></tr>
      <tr><td>Full</td><td>4 z\u0142ota</td></tr>
      <tr><td>Kareta</td><td>5 z\u0142ota</td></tr>
      <tr><td>Poker</td><td>6 z\u0142ota</td></tr>
    </tbody>
  </table>
`;
  var SOLO_SCORE_TABLE = `
  <table class="table">
    <thead><tr><th>Liczba tur</th><th>Wynik</th></tr></thead>
    <tbody>
      <tr><td>13+</td><td>Nie\u017Ale jak na \u017C\xF3\u0142todzioba\u2026</td></tr>
      <tr><td>11\u201312</td><td>Mo\u017Cna na Tobie polega\u0107.</td></tr>
      <tr><td>9\u201310</td><td>Profesjonalista \u2014 \u015Bwiat Ci\u0119 potrzebuje.</td></tr>
      <tr><td>7\u20138</td><td>Na drodze do legendy.</td></tr>
      <tr><td>6 i mniej</td><td>\u017Bywa legenda!</td></tr>
    </tbody>
  </table>
`;
  function buildSetupSteps(playerCount, roster = []) {
    if (playerCount === 1) return buildSoloSetupSteps(roster[0]);
    return buildMultiSetupSteps(playerCount, roster);
  }
  function buildSoloSetupSteps(player) {
    const who = player ? `<strong>${escapeLite(player.name)}</strong>` : "Ty";
    return [
      {
        id: "intro",
        title: "Solo \u2014 zaczynamy",
        body: `
        <p class="lead">Wariant <strong>solo</strong> (1 osoba). Przygotowanie jak dla 2\u20133 graczy, z kilku wa\u017Cnymi zmianami z instrukcji (str. 33).</p>
        <div class="badge-row">
          <span class="badge">Solo</span>
          <span class="badge">Tylko podstawka</span>
          <span class="badge">Cel: 3 potwory + trofeum atrybutu</span>
        </div>
        <p class="tip">Gracz: ${who}. Poradnik <strong>sam liczy tury</strong> (wida\u0107 je w zak\u0142adce Tura).</p>
      `
      },
      {
        id: "board",
        title: "Plansza na \u015Brodku",
        body: ``
      },
      {
        id: "action-deck",
        title: "Wsp\xF3lna talia akcji",
        body: ``
      },
      {
        id: "monsters",
        title: "Potwory na start (solo!)",
        body: `
        <ol class="checklist">
          <li><strong>Zamiast 3\xD7 poziom I:</strong> dobierz <strong>po 1 \u017Cetonie</strong> z wierzchu stos\xF3w <strong>I, II i III</strong>.</li>
          <li>Odkryj \u017Cetony \u2192 przenie\u015B na obszary z \u017Ceton\xF3w obszar\xF3w \u2192 dopasuj karty potwor\xF3w.</li>
          <li><strong>W poradniku:</strong> przy 3 ikonach terenu podaj <strong>numer obszaru</strong> z \u017Cetonu (strza\u0142ki albo wpisz) i ustaw poziom \u2014 potem w fazie II walka opcjonalna po wej\u015Bciu.</li>
        </ol>
        <p class="note">Jeden potw\xF3r na teren (las / g\xF3ry / woda).</p>
      `
      },
      {
        id: "solo-help",
        title: "Karta pomocy solo",
        body: `
        <p>We\u017A <strong>kart\u0119 pomocy do wariantu solo</strong> i po\u0142\xF3\u017C obok planszetki. Przyda si\u0119 do ko\u015Bcianego pokera.</p>
        <p>We\u017A te\u017C zwyk\u0142e karty pomocy (przebieg tury itd.), je\u015Bli chcesz mie\u0107 \u015Bci\u0105g\u0119 przy r\u0119ce.</p>
      `
      },
      {
        id: "player-solo",
        title: player ? `Tw\xF3j wied\u017Amin (${escapeLite(player.name)})` : "Tw\xF3j wied\u017Amin",
        console: true,
        body: playerConsoleHtml({
          who: player ? escapeLite(player.name) : "Ty",
          sid: player?.schoolId || "wilk",
          schoolName: schoolShortName(player?.schoolId || "wilk"),
          prepNumber: 1,
          playerCount: 1,
          isFirst: false,
          gold: 3,
          cards: 5,
          schoolTrophies: 0,
          solo: true
        })
      },
      {
        id: "box",
        title: "Do pude\u0142ka",
        body: (() => {
          return boxSchoolsHtml(player?.schoolId ? [player.schoolId] : [], 1, 3);
        })()
      },
      {
        id: "cleanup",
        title: "Cel i zasady wygranej (solo)",
        body: `
        <p class="lead">Wygrywasz, gdy masz <strong>4 reputacji</strong>, ale musisz spe\u0142ni\u0107 oba warunki:</p>
        <ol class="checklist">
          <li>Zdoby\u0107 <strong>3 trofea za pokonane potwory</strong> (nie odp\u0119dzone).</li>
          <li>Zdoby\u0107 <strong>odkryte trofeum atrybutu</strong> z przygotowania (medytacja przy V).</li>
        </ol>
        <p class="warn">Trofeum atrybutu <strong>nie mo\u017Ce by\u0107 ostatnim</strong> \u2014 najpierw medytacja, potem 3. potw\xF3r. Po wygranej wynik liczysz wg tabeli (zale\u017Cnie od liczby tur z poradnika).</p>
        <h3>Tabela wyniku po wygranej</h3>
        ${SOLO_SCORE_TABLE}
      `
      },
      {
        id: "ready",
        title: "Gotowy \u2014 ruszamy",
        body: `
        <p class="lead">Plansza gotowa. Prowadz\u0119 Ci\u0119 tur\u0119 po turze w trybie solo.</p>
        <p>Pami\u0119taj o r\xF3\u017Cnicach: poker vs tabela, atak potwora z ko\u015Bci, bez nowego potwora po zabiciu, specjalna faza III.</p>
      `,
        nextMode: "turn"
      }
    ];
  }
  function escapeLite(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function buildMultiSetupSteps(n, roster = []) {
    const steps = [
      {
        id: "board",
        title: "Plansza na \u015Brodku",
        body: ``
      },
      {
        id: "action-deck",
        title: "Wsp\xF3lna talia akcji",
        body: ``
      },
      {
        id: "monsters",
        title: "Potwory na start",
        body: buildMonsterSetupHtml(n, roster[0]?.name)
      }
    ];
    for (let i = 0; i < n; i++) {
      const turnOrderIndex = n - 1 - i;
      steps.push(buildPlayerSetupStep(n, turnOrderIndex, i + 1, roster[turnOrderIndex]));
    }
    if (n >= 4) {
      steps.push({
        id: "extra-4-5",
        title: "Dodatki dla 4\u20135 graczy",
        body: `
        <ol class="checklist">
          <li><strong>Dodatkowy stos I:</strong> ${n === 4 ? "1 \u017Ceton" : "2 \u017Cetony"} z poziomu I \u2014 przed poziomem II.</li>
          <li><strong>Atrybut +1:</strong> ka\u017Cdy podnosi 1 atrybut o 1 (od pierwszego, zgodnie z zegarem).</li>
        </ol>
      `
      });
    }
    const unused = ["wilk", "gryf", "kot", "niedzwiedz", "zmija"].filter(
      (id) => !roster.some((r) => (r.schoolId || "") === id)
    );
    const imgc = (src, cls = "") => `<img class="prep-img ${cls}" src="${src}" alt="" decoding="async" />`;
    const backTiles = [].join("");
    steps.push({
      id: "cleanup",
      title: "Do pude\u0142ka",
      body: `
      ${boxSchoolsHtml(roster.map((r) => r.schoolId || ""), n, n <= 3 ? 4 : 0)}
      <details class="prep-more"><summary>Cel gry</summary>
        <p><strong>Cel:</strong> 4 reputacji. Trofea: potw\xF3r / walka z wied\u017Aminem / medytacja. Przy 3 reputacjach medytacja nie daje reputacji i <em>nie ko\u0144czy</em> gry \u2014 wygrywa tylko trofeum z walki.</p>
      </details>
    `
    });
    const order = roster.map(
      (r, i) => `<li class="pawn-chip">${r.schoolId ? imgc(schoolMedalSrc(r.schoolId), "pawn-chip__medal") : ""}<span class="pawn-chip__who"><strong>${escapeLite(r.name)}</strong><small>${i === 0 ? "zaczyna" : `${i + 1}. w kolejno\u015Bci`}</small></span></li>`
    ).join("");
    steps.push({
      id: "ready",
      title: "Gotowi do gry!",
      body: `
      <p class="prep-lead prep-lead--big">St\xF3\u0142 jest gotowy.</p>
      <ul class="pawn-chips">${order}</ul>
      <p class="prep-lead">Gracie zgodnie z ruchem wskaz\xF3wek zegara, zaczyna <strong>pierwszy gracz</strong>. Dalej prowadz\u0119 Was tur\u0119 po turze.</p>
    `,
      nextMode: "turn"
    });
    return steps;
  }
  function buildMonsterSetupHtml(n, firstName = "") {
    let tokens;
    if (n === 1) {
      tokens = `<li><strong>3.</strong> Solo: we\u017A <strong>1 \u017Ceton z wierzchu ka\u017Cdego stosu \u2014 I, II i III</strong>. Po pokonaniu potwora nie dobiera si\u0119 nowego.</li>`;
    } else if (n === 2) {
      tokens = `<li><strong>3.</strong> <strong>2 \u017Cetony poziomu I</strong> i <strong>1 \u017Ceton poziomu II</strong>, zakryte. ${firstName ? `Pierwszy gracz (<strong>${escapeLite(firstName)}</strong>)` : "Pierwszy gracz"} wybiera, przy kt\xF3rym \u017Cetonie obszaru le\u017Cy II \u2014 przy pozosta\u0142ych dw\xF3ch le\u017C\u0105 I.</li>`;
    } else {
      const extra = n === 4 ? " Dodatkowy \u017Ceton poziomu I od\u0142\xF3\u017C na osobny stos obok planszy (krok \u201EDodatki dla 4\u20135 graczy\u201D)." : n === 5 ? " Dwa dodatkowe \u017Cetony poziomu I od\u0142\xF3\u017C na osobny stos obok planszy (krok \u201EDodatki dla 4\u20135 graczy\u201D)." : "";
      tokens = `<li><strong>3.</strong> <strong>3 \u017Cetony poziomu I</strong>, zakryte, losowo po 1 przy ka\u017Cdym z trzech \u017Ceton\xF3w obszaru (las, g\xF3ry, woda).${extra}</li>`;
    }
    return `
    <ol class="checklist">
      <li><strong>1.</strong> Karty potwor\xF3w: stosy I / II / III (odkryte).</li>
      <li><strong>2.</strong> \u017Betony: stosy I / II / III (zakryte, pomieszane).</li>
      ${tokens}
      <li><strong>4\u20136.</strong> Odkryj \u2192 przenie\u015B na obszary \u2192 dopasuj karty.</li>
      <li><strong>W poradniku:</strong> 3 ikony terenu \u2192 numer obszaru z \u017Cetonu + poziom (<strong>max 1 na teren</strong>).</li>
      <li><strong>7.</strong> Potasuj karty walki potwor\xF3w.</li>
    </ol>
  `;
  }
  function schoolMedalSrc(id) {
    return `./img/schools/${id}.webp?v=11`;
  }
  var BOX_SCHOOL_BG = { wilk: "#5b5b5b", gryf: "#d19a2a", niedzwiedz: "#b8362d", kot: "#2f4a8a", zmija: "#4f8a49" };
  var BOX_SCHOOL_NAME = { wilk: "Wilk", gryf: "Gryf", niedzwiedz: "Nied\u017Awied\u017A", kot: "Kot", zmija: "\u017Bmija" };
  function boxSchoolsHtml(playedIds, playerCount, attr = null) {
    const all = ["wilk", "gryf", "kot", "niedzwiedz", "zmija"];
    const played = all.filter((id) => playedIds.includes(id));
    const unused = all.filter((id) => !playedIds.includes(id));
    const back2 = (id) => `./img/trophy-cards/back-${id}.webp`;
    const logo2 = (id, cls = "") => `<img class="box-logo ${cls}" src="${schoolMedalSrc(id)}" alt="${BOX_SCHOOL_NAME[id]}" decoding="async" />`;
    const piece = (art, count, label) => `<span class="box-piece" title="${label}"><span class="box-piece__art">${art}</span><b class="box-piece__n">\xD7${count}</b></span>`;
    const trophyFan = (id, k) => `<span class="box-fan">${Array.from({ length: k }, (_, i) => `<img src="${back2(id)}" alt="" style="--i:${i}" decoding="async" />`).join("")}</span>`;
    const cardStack = `<span class="box-stack">${[0, 1, 2, 3, 4].map((i) => `<img src="./img/cards/action/common-back.png" alt="" style="--i:${i}" decoding="async" />`).join("")}</span>`;
    const tile2 = (id) => {
      const bg = BOX_SCHOOL_BG[id];
      return `<li class="box-tile">
      <span class="box-tile__head">${logo2(id)}<strong>${BOX_SCHOOL_NAME[id]}</strong><span class="box-tile__arrow" aria-hidden="true">\u2192 \u{1F4E6}</span></span>
      <span class="box-tile__pieces">
        ${piece(`<img class="box-pc box-pc--board" src="./img/planszetki/${id}.jpg" alt="" decoding="async" />`, 1, "Planszetka")}
        ${piece(`<span class="box-figure"><img src="${schoolFigureSrc(id)}" alt="" decoding="async" /><i style="background:${bg}"></i></span>`, 1, "Figurka na podstawce")}
        ${piece(cardStack, 10, "Startowe karty akcji")}
        ${piece(trophyFan(id, 4), 4, "Trofea szko\u0142y")}
        ${piece(`<img class="box-pc box-pc--rep" src="./img/tokens/reputation/${id}.png" alt="" decoding="async" />`, 1, "\u017Beton reputacji")}
        ${piece(`<span class="box-cubes">${[0, 1, 2, 3, 4].map(() => `<i class="box-cube" style="--c:${bg}"></i>`).join("")}</span>`, 5, "Znaczniki")}
        ${piece(`<i class="box-hex" style="--c:${bg}"></i>`, 1, "Znacznik tarczy")}
      </span>
    </li>`;
    };
    const left = Math.max(0, 4 - Math.max(0, playerCount - 1));
    const attrCards = attr ? piece(
      `<span class="box-fan box-fan--attr">${["alchemia", "atak", "obrona", "zdolnosc"].map((k, i) => `<img src="./img/trophy-cards/${k}.jpg" alt="" style="--i:${i}" decoding="async" />`).join("")}</span>`,
      attr,
      "Karty trofe\xF3w atrybut\xF3w"
    ) : "";
    const spareSchools = left ? played.map((id) => piece(`<span class="box-spare">${logo2(id, "box-logo--sm")}${trophyFan(id, left)}</span>`, left, `Trofea: ${BOX_SCHOOL_NAME[id]}`)).join("") : "";
    const spare = spareSchools || attrCards ? `<li class="box-tile box-tile--spare"><span class="box-tile__head"><strong>Zostaj\u0105 jeszcze trofea</strong><span class="box-tile__arrow" aria-hidden="true">\u2192 \u{1F4E6}</span></span><span class="box-tile__pieces box-tile__pieces--spare">${spareSchools}${attrCards}</span></li>` : "";
    const cols = Math.max(1, Math.min(3, unused.length));
    return `<ul class="box-tiles" style="--box-cols:${cols}">${unused.map(tile2).join("")}${spare}</ul>`;
  }
  function buildPlayerSetupStep(playerCount, turnOrderIndex, prepNumber, rosterEntry) {
    const res = START_RESOURCES[playerCount][turnOrderIndex];
    const schoolTrophies = playerCount - 1;
    const isFirst = turnOrderIndex === 0;
    const sid = rosterEntry?.schoolId || "";
    const who = rosterEntry ? escapeLite(rosterEntry.name) : `Gracz ${turnOrderIndex + 1}`;
    return {
      id: `player-${turnOrderIndex}`,
      title: `Uk\u0142ada: ${who}`,
      console: true,
      body: playerConsoleHtml({
        who,
        sid,
        schoolName: schoolShortName(sid),
        prepNumber,
        playerCount,
        isFirst,
        gold: res.gold,
        cards: res.cards,
        schoolTrophies
      })
    };
  }
  function schoolShortName(id) {
    return SCHOOLS_LITE[id] || id;
  }
  var SCHOOLS_LITE = { wilk: "Wilk", gryf: "Gryf", kot: "Kot", niedzwiedz: "Nied\u017Awied\u017A", zmija: "\u017Bmija", mantikora: "Mantikora" };
  function buildPlayerBoardSteps({ playerCount, solo }) {
    const n = Math.max(1, Number(playerCount) || 1);
    const trophies = Math.max(0, n - 1);
    const steps = [
      {
        id: "mat-intro",
        focus: "none",
        minimal: true,
        boardImg: PLAYER_BOARD_MAT_SRC,
        boardVer: 1
      },
      {
        id: "mat-cubes",
        focus: "none",
        boardImg: PLAYER_BOARD_MAT_SRC,
        boardOverlayImg: PLAYER_BOARD_POLA_SRC,
        boardVer: 1,
        title: "Imi\u0119 i klocki",
        body: "Wybierz imi\u0119 wied\u017Amina z dost\u0119pnych<br />i po\u0142\xF3\u017C klocki w odpowiednie pola."
      },
      ...solo ? [] : [
        {
          id: "trophies",
          focus: "trophies",
          boardImg: PLAYER_BOARD_MAT_SRC,
          boardVer: 1,
          schoolTrophyPrep: true
        }
      ],
      {
        id: "deck",
        focus: "deck",
        boardImg: PLAYER_BOARD_MAT_SRC,
        boardVer: 1,
        schoolActionDeckPrep: true
      },
      {
        id: "figure-ring",
        focus: "none",
        figurePrep: true
      }
    ];
    return steps;
  }
  var MOVE_HELP = `
  <h3>${chip(ICO.move, "Jak si\u0119 ruszy\u0107?")}</h3>
  <ul class="checklist">
    <li>${ICO.forest()}${ICO.mountain()}${ICO.water()} Odrzu\u0107 kart\u0119 z <strong>pasuj\u0105cym terenem</strong> (las / g\xF3ry / woda) na s\u0105siedni obszar.</li>
    <li>Albo <strong>2 dowolne</strong> karty \u2192 dowolny s\u0105siad.</li>
    <li>Albo <strong>1 karta + ${chip(ICO.gold, "1 z\u0142oto")}</strong> \u2192 dowolny s\u0105siad.</li>
    <li>${chip(ICO.wild, "Uniwersalny")} na <em>karcie</em> (woda+las+g\xF3ry) = 1 karta na dowolny s\u0105siad. Najwy\u017Cej <strong>1 taka karta na ruch</strong>.</li>
  </ul>
`;
  function phase1AfterMove(isSolo5) {
    return `
  <h3>Po ruchu mo\u017Cesz (w dowolnej kolejno\u015Bci)</h3>
  <ul class="checklist">
    <li><strong>Akcja obszaru</strong> \u2014 ka\u017Cd\u0105 konkretn\u0105 akcj\u0119 obszaru najwy\u017Cej raz na tur\u0119 (nawet po wyj\u015Bciu i powrocie). Tropienie = zobacz \u015Bci\u0105g\u0119 \u201E\u017Beton tropu\u201D.</li>
    <li><strong>Poker</strong> \u2014 ${isSolo5 ? "z miejscowymi (solo: vs tabela na karcie pomocy)" : "z wied\u017Aminem na tym samym obszarze (raz z ka\u017Cdym; oboje \u22651 z\u0142oto)"}.</li>
    <li><strong>Zadanie tropienia:</strong> je\u015Bli wesz\u0142e\u015B na obszar z nazwy na \u017Cetonie \u2192 zbierz z\u0142oto i odwr\xF3\u0107 \u017Ceton (masz trop). Zapisz doj\u015Bcie jako <em>zadanie u g\xF3ry</em>.</li>
    <li><strong>Zadanie z eksploracji</strong> (Event #): opcjonalnie w fazie I \u2014 przeczytaj kart\u0119 zdarzenia o danym numerze.</li>
    <li><strong>Potw\xF3r na polu:</strong> wej\u015Bcie <em>nie</em> wymusza walki. W fazie II wybierasz 1 z: walka (opcjonalna) / medytacja / eksploracja.</li>
  </ul>
  ${isSolo5 ? `<details style="margin-top:0.8rem"><summary><strong>Poker solo \u2014 jak gra\u0107</strong></summary>
        <ol class="checklist">
          <li>Wp\u0142a\u0107 <strong>1 z\u0142oto</strong> do puli.</li>
          <li>Rzu\u0107 5 ko\u015B\u0107mi, raz przerzu\u0107 wybrane (opcjonalnie).</li>
          <li>Por\xF3wnaj uk\u0142ad z kart\u0105 pomocy solo / tabel\u0105 poni\u017Cej \u2014 we\u017A nagrod\u0119 z banku.</li>
        </ol>
        ${SOLO_POKER_TABLE}
      </details>` : `<p class="warn">Poker z kim\u015B = <strong>nie walczysz</strong> z nim w fazie II tej tury. Obaj dajecie po 1 z\u0142oto i bank dok\u0142ada 1 \u2014 pula to 3 z\u0142ota.</p>`}
`;
  }
  function phase2Choices(isSolo5, {
    meditateEnabled = true,
    meditateHint = "",
    fightEnabled = true,
    fightHint = ""
  } = {}) {
    const fightCap = fightEnabled ? fightHint || "Masz z kim" : fightHint || "Nie ma z kim";
    const medCap = meditateEnabled ? "Atrybut na V \u2014 we\u017A trofeum" : meditateHint || "\u017Baden atrybut nie jest na V";
    return `
    <p class="tile-lead">Wybierz <strong>jedno</strong>:</p>
    ${tileGridHtml(
      [
        { goto: isSolo5 ? "fight-monster" : "fight", title: "Walka", cap: fightCap, img: "./img/cards/monster-back.webp", disabled: !fightEnabled },
        { goto: "meditate", title: "Medytacja", cap: medCap, img: "./img/cards/trophy-back.webp", disabled: !meditateEnabled, ready: meditateEnabled },
        { goto: "explore", title: "Eksploracja", cap: "Miasto albo dzicz", img: "./img/explore/wilds.webp" }
      ],
      { dataChoices: "phase2" }
    )}
    ${moreHtml(
      "Zasady fazy II",
      `<p>Wybierasz <strong>dok\u0142adnie 1</strong> opcj\u0119 i nie wracasz ju\u017C do ruchu. Walka jest <strong>opcjonalna</strong> \u2014 nawet z potworem na polu mo\u017Cesz medytowa\u0107 albo eksplorowa\u0107. ${isSolo5 ? "W solo nie ma walki z innymi wied\u017Aminami." : ""} Bez celu walki i bez medytacji przechodzisz do eksploracji.</p>`
    )}
  `;
  }
  function fightBranchHtml({ monsterEnabled = true, witcherEnabled = true, hint = "", onSchool = false, witcherReason = "" } = {}) {
    return `
  ${tileGridHtml(
      [
        { goto: "fight-monster", title: "Potw\xF3r", cap: monsterEnabled ? "\u017Beton na Twoim polu" : "Brak potwora tu", img: "./img/cards/monster-back.webp", disabled: !monsterEnabled },
        { goto: "fight-witcher", title: "Wied\u017Amin", cap: witcherEnabled ? "Wied\u017Amin stoi na Twoim polu" : witcherReason || (onSchool ? "Nie na szkole wied\u017Amin\xF3w" : "Brak wied\u017Amina tu"), img: "./img/pawns/witcher-figure.png", disabled: !witcherEnabled }
      ],
      { dataChoices: "fight-type" }
    )}
  ${moreHtml(
      "Zasady",
      `${hint ? `<p>${hint}</p>` : ""}<p>Tylko 1 walka na tur\u0119. Walka z wied\u017Aminem jest zabroniona na szkole i na zamkni\u0119tej karczmie oraz po pokerze z nim w tej turze.</p>`
    )}
`;
  }
  var FIGHT_BRANCH = fightBranchHtml();
  var FIGHT_WITCHER = `
  <ol class="checklist">
    <li>Obaj zatrzymujecie karty z r\u0119ki i nic nie dobieracie. Ka\u017Cdy robi tali\u0119 wytrzyma\u0142o\u015Bci z talii akcji i odrzuconych (r\u0119ka zostaje).</li>
    <li>Zanim zaczniecie, pozostali gracze mog\u0105 obstawi\u0107 wynik (1 z\u0142oto, po jednym zak\u0142adzie; w grze we dw\xF3ch nie ma zak\u0142ad\xF3w).</li>
    <li>Pierwsz\u0105 tur\u0119 gra atakuj\u0105cy, potem na zmian\u0119, a\u017C kto\u015B padnie. Obra\u017Cenia: najpierw tarcza, potem karty z wierzchu talii wytrzyma\u0142o\u015Bci, na ko\u0144cu karty z r\u0119ki (wybierasz sam). Bez kart na r\u0119ce przegrywasz.</li>
    <li>Je\u015Bli obaj stracicie ostatni\u0105 kart\u0119 w tej samej turze, wygrywa ten, kto j\u0105 zagra\u0142.</li>
    <li><strong>Wygrywa atakuj\u0105cy:</strong> bierze trofeum szko\u0142y przeciwnika (tylko raz z ka\u017Cdej szko\u0142y), z\u0142oto wg reputacji przeciwnika (tor na planszy: reputacja 0 \u2192 1 z\u0142oto, 1 \u2192 2, 2 \u2192 3, 3 \u2192 3), +reputacja i zm\u0119czenie. Potem normalna faza III. Obro\u0144ca bierze kart\u0119 kosztu 0, tasuje tali\u0119 akcji i dobiera 3 karty.</li>
    <li><strong>Wygrywa obro\u0144ca:</strong> dostaje z\u0142oto, tasuje tali\u0119 i dobiera 4 karty. Atakuj\u0105cy bierze kart\u0119 kosztu 0 i w fazie III dobiera tylko do 2 kart.</li>
    <li>Zak\u0142ady: kto postawi\u0142 na przegranego, traci \u017Ceton. Kto trafi\u0142, zachowuje \u017Ceton i dostaje tyle z\u0142ota, ile zwyci\u0119zca.</li>
    <li>Po walce obaj: tarcza = obrona, wszystkie karty akcji (talia, odrzucone, r\u0119ka) w jedn\u0105 now\u0105 tali\u0119. Na polu zostaje \u017Ceton zamkni\u0119tej karczmy.</li>
  </ol>
`;
  function meditate(isSolo5) {
    return `
  <p>Medytacja tylko gdy:</p>
  <ul class="checklist">
    <li>Atrybut na poziomie <strong>V</strong>,</li>
    <li>dost\u0119pne trofeum tego atrybutu${isSolo5 ? " (to odkryte obok planszy)" : ""},</li>
    <li>nie masz ju\u017C takiego samego.</li>
  </ul>
  <ol class="checklist">
    <li>We\u017A trofeum, wsu\u0144 odkryte pod doln\u0105 kraw\u0119d\u017A.</li>
    <li>Je\u015Bli reputacja &lt; 3: +1 reputacja i <strong>zm\u0119czenie</strong>.</li>
    <li>Id\u017A do fazy III.</li>
  </ol>
  <p class="warn">${isSolo5 ? "W solo musisz wzi\u0105\u0107 trofeum atrybutu <strong>zanim</strong> pokonasz 3. potwora. Medytacja i tak nie domyka wygranej jako ostatnie trofeum." : "Je\u015Bli masz ju\u017C 3 reputacji \u2014 bierzesz kart\u0119 i jej zdolno\u015B\u0107, ale bez +reputacji i bez zm\u0119czenia, a gra si\u0119 <strong>nie ko\u0144czy</strong> (wygra\u0107 mo\u017Ce tylko trofeum z walki)."}</p>
`;
  }
  function phase3(isSolo5) {
    return `
  <ol class="checklist">
    <li>Odrzu\u0107 karty z r\u0119ki, a\u017C zostanie <strong>najwy\u017Cej 3</strong>. Mo\u017Cesz te\u017C odrzuci\u0107 wi\u0119cej, \u017Ceby wymieni\u0107 karty (karta pomocy solo, s. 33).</li>
    <li>Dobierz karty, a\u017C b\u0119dziesz mie\u0107 <strong>3 na r\u0119ce</strong> \u0142\u0105cznie (nie \u201E3 karty\u201D: z 1 kart\u0105 dobierasz 2, z 3 \u2014 nic; nie myli\u0107 z limitem 7). Pusta talia \u2192 potasuj odrzucone w now\u0105 tali\u0119 i dobieraj dalej.</li>
    <li>Kup <strong>1 kart\u0119</strong> z puli. <strong>Koszt = odrzucenie tylu kart z r\u0119ki</strong>, ile wynosi koszt nadrukowany \xB1 pole puli \u2014 <em>nie p\u0142acisz z\u0142otem</em>. Na planszy s\u0105 trzy znaczniki: <strong>+1</strong> przy dw\xF3ch skrajnych lewych polach (kosztuje o 1 wi\u0119cej) i <strong>\u22121</strong> przy skrajnym prawym (o 1 mniej, ale nie poni\u017Cej 0). We\u017A kart\u0119 na r\u0119k\u0119, przesu\u0144 pul\u0119 w prawo, odkryj now\u0105 na skrajne lewe.</li>
    ${isSolo5 ? `<li><strong>Solo:</strong> je\u015Bli kupi\u0142e\u015B kart\u0119 <em>nie</em> ze skrajnie prawego pola \u2014 na koniec fazy <strong>odrzu\u0107 kart\u0119 ze skrajnie prawego pola</strong> na wsp\xF3lny stos odrzuconych.</li>` : ""}
  </ol>
  <p class="tip">Limit r\u0119ki: <strong>7</strong>. Kupno jest standardowo obowi\u0105zkowe \u2014 <em>FAQ Rebel:</em> je\u015Bli obiektywnie nie mo\u017Cesz kupi\u0107, pomijasz.</p>
  ${isSolo5 ? `<p class="lead">Koniec tury \u2014 zaznacz +1 tur\u0119, potem zn\xF3w Faza I.</p>
         <p class="tip">Wygrana: 3 pokonane potwory + trofeum atrybutu \u2192 tabela wyniku (\u0179r\xF3d\u0142a / \u015Aci\u0105ga).</p>` : `<p class="lead">Koniec tury \u2014 nast\u0119pny gracz zgodnie z zegarem.</p>`}
`;
  }
  var TRAIL_HELP = `
  <h3>${ICO.monster()}${ICO.quest()} \u017Beton tropu \u2014 co to jest?</h3>
  <p class="lead">To <strong>ten sam drewniany/kartonowy \u017Ceton obszaru</strong> (las / g\xF3ry / woda), tylko w innej roli. Masz trzy stosy \u017Ceton\xF3w obszar\xF3w obok planszy \u2014 z nich bierzesz tropy.</p>
  <ol class="checklist">
    <li><strong>Akcja tropienia (faza I, na obszarze z tak\u0105 akcj\u0105):</strong>
      <div>
        1) We\u017A <strong>1 z\u0142oto</strong> z banku do swojej kieszeni.<br>
        2) Wybierz <strong>1 potwora</strong> na mapie, kt\xF3rego chcesz tropi\u0107.<br>
        3) Dobierz <strong>wierzchni \u017Ceton</strong> ze stosu terenu, na kt\xF3rym <em>teraz stoi ten potw\xF3r</em> (np. potw\xF3r w g\xF3rach \u2192 stos g\xF3r).<br>
        4) Po\u0142\xF3\u017C \u017Ceton <strong>odkryty nazw\u0105 obszaru do g\xF3ry</strong> na swojej planszetce i po\u0142\xF3\u017C na nim <strong>1 z\u0142oto z banku</strong> \u2014 to jest <em>zadanie tropienia</em>.<br>
        5) Nazwa na \u017Cetonie <strong>nie mo\u017Ce</strong> by\u0107 Twoj\u0105 obecn\u0105 lokacj\u0105 \u2014 wtedy dobierz kolejny i wtasuj z\u0142y z powrotem.
      </div>
    </li>
    <li><strong>Wykonanie zadania:</strong> w kt\xF3rej\u015B kolejnej turze <strong>wejd\u017A ruchem</strong> na obszar z nazwy na \u017Cetonie.
      <div>
        \u2192 Zabierz z\u0142oto z \u017Cetonu do siebie.<br>
        \u2192 <strong>Odwr\xF3\u0107</strong> \u017Ceton na stron\u0119 z symbolem terenu \u2014 od tej chwili to ju\u017C <strong>\u017Ceton tropu</strong> tego potwora (le\u017Cy przy Twojej planszetce).
      </div>
    </li>
    <li><strong>Po co \u017Ceton tropu?</strong> Gdy walczysz z potworem, do kt\xF3rego masz trop (ten sam rodzaj terenu / ten trop) \u2014 <strong>Ty zaczynasz walk\u0119</strong> (zamiast potwora). To du\u017Ca przewaga.</li>
    <li><strong>Limit:</strong> mo\u017Cesz mie\u0107 najwy\u017Cej <strong>1 \u017Ceton tropu na ka\u017Cdy rodzaj terenu</strong> (1 las, 1 g\xF3ry, 1 woda). FAQ: nowy trop tego samego terenu \u2192 odrzucasz stare zadanie/trop <em>bez</em> zbierania z\u0142ota z \u017Cetonu.</li>
    <li><strong>Pusty stos:</strong> brak \u017Ceton\xF3w danego terenu = nie startujesz zadania tropienia na ten teren.</li>
    <li><strong>\u201EWe\u017A dowolny \u017Ceton tropu\u201D na karcie:</strong> bierzesz \u017Ceton obszaru (jako trop) wg tekstu karty \u2014 zwykle zakryty / wg instrukcji efektu; nie myl z zadaniem tropienia z akcji obszaru.</li>
  </ol>
  <p class="tip"><strong>Przyk\u0142ad (instrukcja):</strong> harpie w Doldeth (g\xF3ry) \u2192 bierzesz \u017Ceton g\xF3rski \u2192 wypada \u201EArd Modron\u201D + 1 z\u0142oto na \u017Cetonie. Gdy dojdziesz do Ard Modron: bierzesz z\u0142oto, odwracasz \u017Ceton \u2192 masz trop harpii.</p>
`;
  var LOCATION_ACTIONS = `
  <h3>Szybka \u015Bci\u0105ga akcji obszar\xF3w</h3>
  <p class="note">Znaki Gemini pod nazw\u0105 miejscowo\u015Bci. Akcja fazy I \u2014 opcjonalna, raz na tur\u0119.</p>
  <ul class="checklist">
    <li>${actionIconHtml("schoolTrain")} <strong>Szko\u0142y (0, 1, 3, 10, 15, 17):</strong> koszt ${ICO.gold()} = poziom docelowy \u2192 +1 atak/obrona/alchemia; specjalno\u015B\u0107 tylko we w\u0142asnej szkole.</li>
    <li>${actionIconHtml("defenseLevel")} Cidaris \xB7 ${actionIconHtml("alchemyLevel")} Ban Ard \xB7 ${actionIconHtml("specialtyLevel")} Glenmore \xB7 ${actionIconHtml("attackLevel")} Ard Modron \u2014 darmowy trening gdy atrybut \u2264 poziom wied\u017Amina (alchemia przy awansie daje te\u017C eliksir).</li>
    <li>${actionIconHtml("gainElixir")} <strong>Eliksir:</strong> Beauclair, Dhuwod, Cintra (limit 4).</li>
    <li>${actionIconHtml("dicePoker")} <strong>Poker:</strong> Novigrad (6), Loc Ichaer (14).</li>
    <li>${actionIconHtml("cleanPool")} <strong>Wyzima (7):</strong> 0 z\u0142ota \u2192 +1 z\u0142oto; mo\u017Cesz spali\u0107 karty z puli na polach z p\u0142omieniem.</li>
    <li>${actionIconHtml("trashDraw")} <strong>Vengerberg (8):</strong> usu\u0144 1 kart\u0119 z r\u0119ki \u2192 kup 1 z puli (koszt \u2264+1).</li>
    <li>${actionIconHtml("trailGold")} <strong>Tropienie:</strong> Hengfors (2), Doldeth (13) \u2014 akcja: +1 z\u0142oto z banku, potw\xF3r, \u017Ceton obszaru z 1 z\u0142otem z banku.</li>
  </ul>
  <h3>Tereny na planszy (ruch)</h3>
  <ul class="checklist">
    <li>${ICO.water()} <strong>Woda:</strong> Kaer Seren, Ban Ard, Cidaris, Glenmore, Loc Ichaer, Gorthur Gvaed</li>
    <li>${ICO.forest()} <strong>Las:</strong> Novigrad, Wyzima, Vengerberg, Haern Caduch, Dhuwod, Stygga (+ Mantikora 0)</li>
    <li>${ICO.mountain()} <strong>G\xF3ry:</strong> Hengfors, Kaer Morhen, Cintra, Beauclair, Doldeth, Ard Modron</li>
  </ul>
  ${TRAIL_HELP}
`;
  function quickRef(isSolo5) {
    return `
  <h3>Z\u0142ota zasada</h3>
  <p>Tekst na kartach ma pierwsze\u0144stwo przed instrukcj\u0105.</p>
  <h3>Struktura tury</h3>
  <p><strong>I</strong> ruch i akcje \u2192 <strong>II</strong> walka / medytacja / eksploracja \u2192 <strong>III</strong> dob\xF3r i obowi\u0105zkowy zakup.</p>
  ${isSolo5 ? `<h3>Solo \u2014 skr\xF3t r\xF3\u017Cnic</h3>
         <ul class="checklist">
           <li>Start: 3 z\u0142ota, 5 kart; potwory I+II+III; 1 odkryte trofeum atrybutu.</li>
           <li>Poker: vs tabela nagr\xF3d.</li>
           <li>Atak potwora: ko\u015B\u0107 1\u20133 szar\u017Ca / 4\u20136 ugryzienie.</li>
           <li>Po zabiciu: bez nowego potwora; po odp\u0119dzeniu: nowy tego poziomu.</li>
           <li>Faza III: kupno nie z prawego skraju \u2192 odrzu\u0107 praw\u0105 kart\u0119 puli.</li>
           <li>Wygrana: 3 pokonane + trofeum atrybutu; poradnik liczy tury.</li>
         </ul>
         <h3>Wynik solo</h3>
         ${SOLO_SCORE_TABLE}
         <h3>Poker solo</h3>
         ${SOLO_POKER_TABLE}` : `<h3>Awans</h3>
         <p>Wszystkie atrybuty powy\u017Cej poziomu \u2192 awans. II/III: +1 karta; IV/V: +2.</p>
         <h3>Powi\u0105zania</h3>
         <p>+1 obrona \u2192 +1 tarcza. +1 alchemia \u2192 +1 eliksir. Atrybutu na V nie obni\u017Casz.</p>`}
`;
  }

  // js/map-prep-pawns.js
  var MAP_PREP_PAWN_ASSET_V = "3";
  var REP_TOKEN_FALLBACK = "./img/tokens/reputation/wilk.png";
  var WITCHER_FIGURE_SRC = "./img/pawns/witcher-figure.png";
  function schoolRepTokenSrc(schoolId) {
    const id = canonicalSchoolId(schoolId);
    return `./img/tokens/reputation/${id}.png`;
  }
  function schoolRepTokenFallbackSrc() {
    return REP_TOKEN_FALLBACK;
  }

  // js/guide.js
  var MOVE_COSTS = [
    {
      id: "match",
      title: "1 karta terenu",
      short: "Pasuj\u0105cy las / g\xF3ry / woda",
      cards: 1,
      gold: 0,
      tip: "Odrzu\u0107 1 kart\u0119 z ikon\u0105 terenu takiego jak miejsce, na kt\xF3re idziesz."
    },
    {
      id: "wild",
      title: "1 karta uniwersalna",
      short: "Woda+las+g\xF3ry na karcie",
      cards: 1,
      gold: 0,
      tip: "Symbol uniwersalny = woda + las + g\xF3ry w jednym okr\u0119gu. Liczy si\u0119 jak dowolny teren. Najwy\u017Cej 1 taka karta na ruch."
    },
    {
      id: "two",
      title: "2 dowolne karty",
      short: "Bez dopasowania terenu",
      cards: 2,
      gold: 0,
      tip: "Odrzu\u0107 dowolne 2 karty \u2192 mo\u017Cesz wej\u015B\u0107 na dowolnego s\u0105siada."
    },
    {
      id: "card_gold",
      title: "1 karta + 1 z\u0142oto",
      short: "Mieszany koszt",
      cards: 1,
      gold: 1,
      tip: "Odrzu\u0107 1 dowoln\u0105 kart\u0119 i zap\u0142a\u0107 1 z\u0142oto \u2192 dowolny s\u0105siad."
    }
  ];
  function moveCostById(id) {
    return MOVE_COSTS.find((c) => c.id === id);
  }
  function applyMoveCost(player, costId) {
    const cost = moveCostById(costId);
    if (!player || !cost) return { ok: false, reason: "Brak gracza / kosztu." };
    if ((player.cards || 0) < cost.cards) {
      return { ok: false, reason: `Za ma\u0142o kart na r\u0119ce (potrzeba ${cost.cards}).` };
    }
    if ((player.gold || 0) < cost.gold) {
      return { ok: false, reason: `Za ma\u0142o z\u0142ota (potrzeba ${cost.gold}).` };
    }
    player.cards = Math.max(0, (player.cards || 0) - cost.cards);
    player.gold = Math.max(0, (player.gold || 0) - cost.gold);
    player.lastMoveCost = costId;
    return { ok: true, cost };
  }
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function terrainIco(id) {
    return id === "forest" ? ICO.forest() : id === "mountain" ? ICO.mountain() : id === "water" ? ICO.water() : ICO.wild();
  }
  function tcardHtml(tokenIco, art = "koszt-0-3") {
    return `<span class="tcard"><img class="tcard__art" src="./img/cards/action/by-cost/${art}.png" alt="" /><span class="tcard__tok">${tokenIco}</span></span>`;
  }
  function terrainChip(terrainId) {
    const t = TERRAIN[terrainId];
    if (!t) return "";
    const ico = terrainId === "forest" ? ICO.forest() : terrainId === "mountain" ? ICO.mountain() : terrainId === "water" ? ICO.water() : "";
    return `${ico} <strong>${escapeHtml(t.label)}</strong>`;
  }
  function moveCostChooserHtml({ fromLoc, toLoc, playerName, selectedCostId, player = null, hud = false, extraMore = "" }) {
    const lack = (c) => {
      if (!player) return "";
      if ((player.cards || 0) < c.cards) return `Za ma\u0142o kart (${player.cards || 0}/${c.cards})`;
      if ((player.gold || 0) < c.gold) return `Za ma\u0142o z\u0142ota (${player.gold || 0}/${c.gold})`;
      return "";
    };
    const anyOk = !player || MOVE_COSTS.some((c) => !lack(c));
    const to = toLoc;
    const from = fromLoc;
    const terrainLine = to ? `Cel: <strong>${escapeHtml(to.name)}</strong> (#${to.number}) \u2014 teren ${terrainChip(to.terrain)}` : "Wybierz s\u0105siada na mapie / li\u015Bcie.";
    const fromLine = from ? `Z: <strong>${escapeHtml(from.name)}</strong> (#${from.number})` : "";
    const grid = `<div class="tile-grid tile-grid--cost">
        ${MOVE_COSTS.map(
      (c) => tileHtml({
        data: `data-move-cost="${c.id}"`,
        title: escapeHtml(c.title),
        cap: escapeHtml(lack(c) || c.short),
        disabled: !!lack(c),
        active: selectedCostId === c.id,
        icon: c.id === "match" ? tcardHtml(to ? terrainIco(to.terrain) : ICO.wild(), "koszt-0-3") : c.id === "wild" ? tcardHtml(ICO.wild(), "koszt-0-4") : c.id === "two" ? `<img class="mc-card" src="./img/cards/action/by-cost/koszt-0-1.png" alt="" /><img class="mc-card" src="./img/cards/action/by-cost/koszt-0-2.png" alt="" />` : `<img class="mc-card" src="./img/cards/action/by-cost/koszt-0-1.png" alt="" /><img class="mc-coin" src="./img/gold/coin-gold.png" alt="" />`
      })
    ).join("")}
      </div>`;
    const stuck = anyOk ? "" : `<p class="warn">Nie sta\u0107 Ci\u0119 na ten ruch. Zosta\u0144 na polu i przejd\u017A do fazy II.</p><div class="tile-grid">${tileHtml({ goto: "phase2", title: "Id\u0119 do fazy II", cap: "Bez ruchu", icon: ICO.phase2() })}</div>`;
    const rules = moreHtml("Zasady ruchu", MOVE_COSTS.map((c) => `<p><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.tip)}</p>`).join("") + `<p>Po klikni\u0119ciu poradnik odejmie karty / z\u0142oto w trackerze (mo\u017Cesz poprawi\u0107 r\u0119cznie).</p>`);
    if (hud) {
      return `
    <div class="th-cost-head" role="region" aria-label="Koszt ruchu">
      <span class="th-chip">${fromLine ? fromLine.replace("Z: ", "") : ""}</span><span class="th-arrow">\u2192</span><span class="th-chip th-chip--to">${to ? `<strong>${escapeHtml(to.name)}</strong> (#${to.number}) ${terrainChip(to.terrain)}` : ""}</span>
      <span class="th-cost-q">Czym p\u0142acisz?</span>
    </div>
    ${grid}
    ${stuck}
    <div class="th-mores">${rules}${extraMore}</div>`;
    }
    return `
    <div class="guide-box guide-move" role="region" aria-label="Koszt ruchu">
      <h3 style="margin:0.1rem 0 0.4rem">Dok\u0105d idziesz${playerName ? `, ${escapeHtml(playerName)}` : ""}?</h3>
      <p class="lead" style="margin:0">${terrainLine}</p>
      ${fromLine ? `<p class="note" style="margin:0.35rem 0 0">${fromLine}</p>` : ""}
      <p class="tile-lead" style="margin:0.7rem 0 0.3rem"><strong>Czym p\u0142acisz?</strong> Kliknij:</p>
      ${grid}
      ${stuck}
      ${rules}
    </div>
  `;
  }
  function affordNote(player, cardsNeed, goldNeed) {
    if (!player) return "";
    const cardsOk = (player.cards || 0) >= cardsNeed;
    const goldOk = (player.gold || 0) >= goldNeed;
    if (cardsOk && goldOk) return "masz zasoby";
    const miss = [];
    if (!cardsOk) miss.push(`kart ${player.cards || 0}/${cardsNeed}`);
    if (!goldOk) miss.push(`z\u0142ota ${player.gold || 0}/${goldNeed}`);
    return `uwaga: ${miss.join(", ")}`;
  }
  function destinationPreviewHtml(toId, { player, roster = [], monsters = {} } = {}) {
    const to = locById(toId);
    if (!to) return `<p class="warn">Nieznane pole.</p>`;
    const mon = monsters?.[toId];
    const others = (roster || []).filter(
      (r) => r && r !== player && r.locationId === toId
    );
    const t = TERRAIN[to.terrain];
    return `
    <div class="guide-box guide-dest-preview">
      <p class="step-kicker" style="margin:0">Cel ruchu</p>
      <h3 style="margin:0.25rem 0 0.4rem">${escapeHtml(to.name)} (#${to.number})</h3>
      <p class="lead" style="margin:0">Teren: ${terrainChip(to.terrain)}</p>
      ${mon ? `<p class="warn" style="margin-top:0.55rem">${ICO.monster()} <strong>Potw\xF3r</strong> na polu${mon.level ? ` (poz. ${escapeHtml(String(mon.level))})` : ""} \u2014 w fazie II mo\u017Cesz walczy\u0107 (opcjonalnie).</p>` : ""}
      ${others.length ? `<p class="warn" style="margin-top:0.55rem">${ICO.specialty()} Inny wied\u017Amin: <strong>${others.map((o) => escapeHtml(o.name)).join(", ")}</strong> \u2014 mo\u017Cliwa walka / poker.</p>` : ""}
      ${locationActionGuideHtml(to, { heading: "Co zyskasz / zrobisz na tym polu (znak)" })}
    </div>
  `;
  }
  function mapLocPopupHtml(toId, { player, roster = [], monsters = {} } = {}) {
    const to = locById(toId);
    if (!to) return "";
    const mon = monsters?.[toId];
    const others = (roster || []).filter(
      (r) => r && r !== player && r.locationId === toId
    );
    const t = TERRAIN[to.terrain];
    const hint = actionHintFor(to) || LOCATION_ACTION_HINTS[to.actionKey] || "";
    return `
    <p class="step-kicker" style="margin:0">Cel ruchu</p>
    <h3 class="map-loc-popup-title">${escapeHtml(to.name)} <span class="loc-num">#${to.number}</span></h3>
    <p class="map-loc-popup-meta">${terrainChip(to.terrain)}${to.school ? " \xB7 szko\u0142a" : ""}</p>
    ${to.actionKey ? `<div class="map-loc-popup-action">${actionIconHtml(to.actionKey, { width: 100, height: 34 })}${hint ? `<p class="map-loc-popup-hint">${escapeHtml(hint)}</p>` : ""}</div>` : hint ? `<p class="map-loc-popup-hint"><strong>Znak:</strong> ${escapeHtml(hint)}</p>` : ""}
    ${mon ? `<p class="warn" style="margin:0.45rem 0 0">${ICO.monster()} <strong>Potw\xF3r</strong>${mon.level ? ` (poz. ${escapeHtml(String(mon.level))})` : ""} \u2014 walka opcjonalna (faza II)</p>` : ""}
    ${others.length ? `<p class="warn" style="margin:0.45rem 0 0">${ICO.specialty()} Inny wied\u017Amin: <strong>${others.map((o) => escapeHtml(o.name)).join(", ")}</strong></p>` : ""}
  `;
  }
  function neighborPickerHtml(fromId, { player, monsters } = {}) {
    const from = locById(fromId);
    if (!from) {
      return `<p class="warn">Brak pozycji startowej \u2014 wr\xF3\u0107 do <strong>Gracze</strong> i wybierz szko\u0142\u0119 (pionek stawia si\u0119 automatycznie na szkole).</p>`;
    }
    const neigh = neighborsOf(fromId).map((id) => locById(id)).filter(Boolean);
    if (!neigh.length) {
      return `<p class="warn">Brak s\u0105siad\xF3w w schemacie \u2014 sprawd\u017A map\u0119.</p>`;
    }
    const hasMonster = (locId) => {
      const m = monsters?.[locId];
      return Boolean(m && m.count > 0);
    };
    return `
    <div class="guide-box guide-destinations">
      <p class="step-kicker" style="margin:0">Dok\u0105d mo\u017Cesz i\u015B\u0107</p>
      <p class="lead" style="margin:0.35rem 0 0">Stoisz na <strong>${escapeHtml(from.name)}</strong> (#${from.number}). Kliknij cel \u2014 potem wybierzesz dok\u0142adny koszt z r\u0119ki.</p>
      <div class="choice-grid move-dest-grid">
        ${neigh.map((n) => {
      const t = TERRAIN[n.terrain];
      const tLabel = t?.label || n.terrain;
      const matchOk = affordNote(player, 1, 0);
      const twoOk = affordNote(player, 2, 0);
      const mixOk = affordNote(player, 1, 1);
      const mon = hasMonster(n.id);
      return `
          <button type="button" class="choice ${mon ? "choice-danger" : ""}" data-move-to="${n.id}">
            <strong>${escapeHtml(n.name)} (#${n.number})${mon ? ` ${ICO.monster()} potw\xF3r!` : ""}</strong>
            <span>Teren celu: ${terrainChip(n.terrain)}</span>
            ${mon ? `<span class="warn" style="margin:0.25rem 0 0">Wej\u015Bcie \u2192 poradnik uruchomi walk\u0119</span>` : ""}
            <span class="move-cost-lines">
              <span><strong>Najtaniej:</strong> 1 karta ${escapeHtml(tLabel)} <em>(${escapeHtml(matchOk)})</em></span>
              <span><strong>Albo:</strong> 1\xD7 uniwersalna (3 tereny) \xB7 2 dowolne karty <em>(${escapeHtml(twoOk)})</em> \xB7 1 karta + 1 z\u0142oto <em>(${escapeHtml(mixOk)})</em></span>
            </span>
          </button>`;
    }).join("")}
      </div>
      <p class="note" style="margin:0.55rem 0 0">Na mapie (St\xF3\u0142) s\u0105siedzi s\u0105 pod\u015Bwietleni na z\u0142oto, gdy ruszasz si\u0119 w turze.</p>
    </div>
  `;
  }
  function locationActionSteps(loc) {
    if (!loc) {
      return {
        title: "Brak lokacji",
        steps: ["Wybierz szko\u0142\u0119 w zak\u0142adce Gracze \u2014 pionek staje na szkole startowej."],
        tip: ""
      };
    }
    const key = loc.actionKey;
    const hint = actionHintFor(loc) || LOCATION_ACTION_HINTS[key] || "";
    const base = {
      title: `${loc.name} (#${loc.number})`,
      tip: hint
    };
    switch (key) {
      case "schoolTrain":
        return {
          ...base,
          steps: [
            "To szko\u0142a wied\u017Ami\u0144ska (z\u0142oty punkt na schemacie).",
            "Wybierz 1 atrybut: atak / obrona / alchemia / specjalno\u015B\u0107.",
            "Zap\u0142a\u0107 z\u0142otem tyle, ile wynosi poziom DOCZELOWY (aktualny + 1) \u2014 zwykle 2, 3, 4 albo 5.",
            "Podnie\u015B ten atrybut o +1 na swojej planszy.",
            "Zdolno\u015B\u0107 szko\u0142y: tylko we w\u0142asnej szkole (nie w cudzej).",
            "T\u0119 konkretn\u0105 akcj\u0119 szko\u0142y najwy\u017Cej raz na tur\u0119."
          ]
        };
      case "trailGold":
        return {
          ...base,
          steps: [
            "We\u017A od razu +1 z\u0142oto do kieszeni (z banku).",
            "Opcja \u2014 zadanie tropienia: zap\u0142a\u0107 1 z\u0142oto.",
            "Dobierz \u017Ceton obszaru o terenie takim, jak teren POTWORA, kt\xF3rego tropisz (las/g\xF3ry/woda).",
            "Po\u0142\xF3\u017C \u017Ceton nazw\u0105 do g\xF3ry na planszy gracza i po\u0142\xF3\u017C na nim 1 z\u0142oto z banku.",
            "Gdy wejdziesz p\xF3\u017Aniej na t\u0119 nazw\u0119: zbierz z\u0142oto z \u017Cetonu i odwr\xF3\u0107 go \u2192 masz \u017Ceton tropu.",
            "Limit: max 1 trop na ka\u017Cdy rodzaj terenu."
          ]
        };
      case "dicePoker":
        return {
          ...base,
          steps: [
            "To pole z ikon\u0105 ko\u015Bci \u2014 poker z miejscowymi.",
            "Multi: Ty i przeciwnik musicie mie\u0107 \u22651 z\u0142oto; wp\u0142acacie do puli (zwykle + bank).",
            "Solo: wp\u0142a\u0107 1 z\u0142oto i graj vs tabela na karcie pomocy solo.",
            "Rzu\u0107 5 ko\u015B\u0107mi, raz mo\u017Cesz przerzuci\u0107 wybrane.",
            "Najlepszy uk\u0142ad wygrywa pul\u0119 / nagrod\u0119 z tabeli.",
            "Uwaga: po pokerze z kim\u015B nie walczysz z nim w fazie II tej tury."
          ]
        };
      case "cleanPool":
        return {
          ...base,
          steps: [
            "G\xF3ra znaku: masz 0 z\u0142ota \u2192 bierz +1 z\u0142oto (darmowy zastrzyk).",
            "D\xF3\u0142 znaku: pola puli kart z p\u0142omieniem = mo\u017Cesz SPALI\u0106 (usun\u0105\u0107 z gry) kart\u0119 z tego slotu.",
            "Na Wyzimie zwykle mo\u017Cesz wyczy\u015Bci\u0107 wskazane sloty (2. i 4.) \u2014 sp\xF3jrz na plansz\u0119.",
            "Akcj\u0119 obszaru (ka\u017Cdy konkretny efekt) najwy\u017Cej raz na tur\u0119."
          ]
        };
      case "trashDraw":
        return {
          ...base,
          steps: [
            "Znak Vengerberg: usu\u0144 1 kart\u0119 z r\u0119ki z gry.",
            "Kup 1 kart\u0119 z odkrytej puli na planszy.",
            "Koszt nowej karty mo\u017Ce by\u0107 ni\u017Cszy, r\xF3wny albo o 1 wy\u017Cszy od kosztu usuni\u0119tej.",
            "We\u017A kupion\u0105 kart\u0119 na r\u0119k\u0119. Raz na tur\u0119."
          ]
        };
      case "defenseLevel":
        return {
          ...base,
          steps: [
            "Znak: OBRONA \u2264 POZIOM wied\u017Amina.",
            "Sprawd\u017A: Tw\xF3j poziom obrony \u2264 Tw\xF3j poziom postaci?",
            "Je\u015Bli tak \u2192 +1 obrona (i zwykle tarcza dogania obron\u0119 przy awansie).",
            "Je\u015Bli nie \u2014 nie bierzesz darmowego treningu obrony tutaj."
          ]
        };
      case "alchemyLevel":
        return {
          ...base,
          steps: [
            "Znak: + alchemia (tylko gdy alchemia \u2264 poziom wied\u017Amina).",
            "Podnie\u015B alchemi\u0119 o +1.",
            "Przy ka\u017Cdym podniesieniu alchemii dobierasz 1 kart\u0119 eliksiru (limit 4)."
          ]
        };
      case "specialtyLevel":
        return {
          ...base,
          steps: [
            "Znak: ZDOLNO\u015A\u0106 SPECJALNA \u2264 POZIOM.",
            "Je\u015Bli specjalno\u015B\u0107 \u2264 poziom wied\u017Amina \u2192 +1 specjalno\u015B\u0107.",
            "Raz na tur\u0119 ta akcja."
          ]
        };
      case "attackLevel":
        return {
          ...base,
          steps: [
            "Znak: ATAK \u2264 POZIOM.",
            "Je\u015Bli atak \u2264 poziom wied\u017Amina \u2192 +1 atak.",
            "Darmowy trening \u2014 bez p\u0142acenia z\u0142otem (w przeciwie\u0144stwie do szko\u0142y)."
          ]
        };
      case "gainElixir":
      case "cintraElixir":
        return {
          ...base,
          steps: [
            "Znak: + eliksir (butelka / karta eliksiru).",
            "Dobierz 1 kart\u0119 eliksiru.",
            "Limit: maksymalnie 4 eliksiry.",
            "Raz na tur\u0119 ta akcja obszaru."
          ]
        };
      default:
        return {
          ...base,
          steps: [
            hint || "Sp\xF3jrz na znak pod nazw\u0105 lokacji na planszy i wykonaj go raz w tej turze.",
            "Potem mo\u017Cesz i\u015B\u0107 dalej (kolejny ruch za kart\u0119) albo przej\u015B\u0107 do fazy II."
          ]
        };
    }
  }
  function locationActionGuideHtml(loc, { heading = "Akcja tego pola (znaki na planszy)" } = {}) {
    const g = locationActionSteps(loc);
    if (!loc) {
      return `<div class="guide-box"><p class="warn">${escapeHtml(g.steps[0])}</p></div>`;
    }
    const icon = actionIconHtml(loc.actionKey, { width: 120, height: 40 });
    return `
    <div class="guide-box guide-loc" role="region" aria-label="Akcja obszaru">
      <p class="step-kicker" style="margin:0">${escapeHtml(heading)}</p>
      <h3 style="margin:0.25rem 0 0.35rem">${escapeHtml(g.title)}</h3>
      ${icon ? `<div class="loc-action-icon" title="Znak pod nazw\u0105 miejscowo\u015Bci">${icon}</div>` : ""}
      ${g.tip ? `<p class="lead" style="margin:0.35rem 0 0">${escapeHtml(g.tip)}</p>` : ""}
      <ol class="checklist guide-steps">
        ${g.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
      <p class="note">Akcja <strong>fazy I</strong> \u2014 opcjonalna, raz na tur\u0119. Nie myl z faz\u0105 II (walka / medytacja / eksploracja).</p>
    </div>
  `;
  }
  function exploreGuideHtml(loc, isSolo5) {
    const locBlock = loc ? locationActionGuideHtml(loc, {
      heading: "Znaki na Twoim polu (przypomnienie \u2014 to by\u0142a faza I)"
    }) : `<p class="note">Nie masz ustawionej lokacji \u2014 ustaw j\u0105 na Stole, \u017Ceby zobaczy\u0107 znaki pola.</p>`;
    const phase2 = isSolo5 ? `
      <ol class="checklist">
        <li>Wybierz tali\u0119: <strong>miasto</strong> albo <strong>dzikie ost\u0119py</strong>.</li>
        <li>Dobierz kart\u0119 sam.</li>
        <li>Zakryj rezultaty \u2014 czytasz tylko wst\u0119p i 2 opcje.</li>
        <li>Wybierz opcj\u0119; odczytaj tylko jej rezultat.</li>
        <li>Karta do pude\u0142ka albo zostaje jako <strong>zadanie</strong>.</li>
      </ol>` : `
      <ol class="checklist">
        <li>Wybierz: <strong>miasto</strong> albo <strong>dzikie ost\u0119py</strong>.</li>
        <li>Gracz po prawej dobiera i czyta wst\u0119p + opcje <strong>bez</strong> rezultat\xF3w.</li>
        <li>Ty wybierasz; s\u0142yszysz tylko wybrany rezultat.</li>
        <li>Karta do pude\u0142ka albo jako <strong>zadanie</strong>.</li>
      </ol>`;
    return `
    <div class="guide-box guide-explore">
      <p class="step-kicker" style="margin:0">Faza II \u2014 eksploracja (karty)</p>
      <h3 style="margin:0.25rem 0 0.4rem">Co robi\u0107 teraz</h3>
      <p class="lead" style="margin:0">To NIE jest znak pod nazw\u0105 miasta \u2014 to dob\xF3r karty eksploracji.</p>
      ${phase2}
      <p class="note">Brak z\u0142ota na opcj\u0119 z karty = nie mo\u017Cesz jej wybra\u0107.</p>
    </div>
    ${locBlock}
  `;
  }
  function nowDoingGuideHtml(player, { isSolo: isSolo5 = false } = {}) {
    const loc = player?.locationId ? locById(player.locationId) : null;
    const now = player?.nowDoing || "czekam";
    if (now === "faza1") {
      return `
      <div class="guide-inline">
        <p class="tip"><strong>Faza I:</strong> najpierw obowi\u0105zkowy ruch (albo od razu faza II). Po ruchu mo\u017Cesz zrobi\u0107 akcj\u0119 ze znaku na polu.</p>
        ${loc ? locationActionGuideHtml(loc) : `<p class="warn">Brak lokacji \u2014 wr\xF3\u0107 do Graczy i wybierz szko\u0142\u0119 (start automatyczny).</p>`}
      </div>`;
    }
    if (now === "poker") {
      if (loc) {
        return `<div class="guide-inline">${locationActionGuideHtml(loc, { heading: "Poker / akcja obszaru na tym polu" })}</div>`;
      }
      return `
      <div class="guide-inline">
        <div class="guide-box">
          <p class="tip">Je\u015Bli pole ma ko\u015Bci \u2014 graj poker. Inaczej wykonaj znak obszaru (patrz panel lokacji).</p>
        </div>
      </div>`;
    }
    if (now === "eksploracja") {
      return `<div class="guide-inline">${exploreGuideHtml(loc, isSolo5)}</div>`;
    }
    if (now === "walka") {
      return `<div class="guide-inline"><p class="tip">Id\u017A do zak\u0142adki <strong>Tura \u2192 Faza II \u2192 Walka</strong> \u2014 tam jest rozpisane krok po kroku (tarcza \u2260 \u015Bmier\u0107).</p></div>`;
    }
    if (now === "medytacja") {
      return `<div class="guide-inline"><p class="tip">Medytacja tylko przy atrybucie na <strong>V</strong> + wolne trofeum. Potem zwykle +reputacja i zm\u0119czenie.</p></div>`;
    }
    if (now === "faza3") {
      return `<div class="guide-inline"><p class="tip">Faza III: odrzu\u0107 ile chcesz \u2192 dobierz do <strong>3</strong> \u2192 kup 1 z puli (p\u0142acisz odrzuceniem kart, nie z\u0142otem).</p></div>`;
    }
    return "";
  }

  // js/map/constants.js
  var MAP_FLAG = {
    yTop: 0.6,
    w: 3.35,
    h: 5.8,
    notch: 0.85,
    edgePad: 4.4,
    woodX: 100,
    woodW: 58.5,
    get viewW() {
      return this.woodX + this.woodW + 0.6;
    },
    get shellW() {
      return this.woodX + this.woodW - 0.6;
    }
  };
  var CARD_SLOT_WIDTH_FRAC = 0.7;

  // js/map/wood-card-layout.js
  var ACTION_DECK_SLOT_ID = "6";
  function woodCardLayout() {
    const { yTop, w: flagW, h: flagH, edgePad, woodX, woodW } = MAP_FLAG;
    const tokenR = 2.2;
    const colGap = 4.2;
    const rightPad = 1.25;
    const woodRight = woodX + woodW;
    const leftSlotX = woodX + edgePad + flagW;
    const slotWMax = (woodRight - rightPad - leftSlotX - colGap) / 2;
    const slotW = slotWMax * CARD_SLOT_WIDTH_FRAC;
    const slotInsetX = (slotWMax - slotW) / 2;
    const leftSlotW = slotW;
    const leftSlotXAdj = leftSlotX + slotInsetX;
    const rightSlotX = leftSlotX + slotWMax + colGap + slotInsetX;
    const rightSlotW = slotW;
    const woodBottom = yTop + 83.8;
    const rightTopStart = yTop + flagH - 1.15;
    const bottomPad = edgePad;
    const slotGap = 1.55;
    const firstBreak = slotGap;
    const rightCount = 7;
    const rightAvail = woodBottom - bottomPad - rightTopStart;
    const slotH = (rightAvail - (rightCount - 1) * slotGap) / rightCount;
    return {
      yTop,
      flagW,
      flagH,
      edgePad,
      woodX,
      woodW,
      woodRight,
      tokenR,
      rightPad,
      leftSlotX: leftSlotXAdj,
      leftSlotW,
      rightSlotX,
      rightSlotW,
      slotWMax,
      slotX: leftSlotXAdj,
      slotW: leftSlotW,
      slotH,
      slotGap,
      firstBreak,
      rightTopStart,
      woodBottom,
      bottomPad,
      rightCount
    };
  }
  var LIP_INSET = 0.35;
  function actionDeckSlotSvgRect() {
    const L = woodCardLayout();
    return {
      x: L.rightSlotX,
      y: L.rightTopStart,
      w: L.rightSlotW,
      h: L.slotH,
      lipInset: LIP_INSET
    };
  }
  function actionDeckLipSvgRect() {
    const L = woodCardLayout();
    return {
      x: L.rightSlotX + LIP_INSET,
      y: L.rightTopStart + LIP_INSET,
      w: L.rightSlotW - 2 * LIP_INSET,
      h: L.slotH - 2 * LIP_INSET
    };
  }

  // js/map/shell-geometry.js
  function bottomNotches() {
    const { leftSlotX: lx, leftSlotW: lw, rightSlotX: rx, rightSlotW: rw } = woodCardLayout();
    const depth = 1.45;
    const angleDeg = 70;
    const sideInset = depth / Math.tan(angleDeg * Math.PI / 180);
    const make = (x, w) => ({
      x0: x,
      x1: x + w,
      xt0: x + sideInset,
      xt1: x + w - sideInset,
      d: depth
    });
    return [make(lx, lw), make(rx, rw)];
  }
  function notchPathSeg(n, y1) {
    return [`H${n.x1}`, `L${n.xt1} ${y1 - n.d}`, `H${n.xt0}`, `L${n.x0} ${y1}`].join(" ");
  }
  function boardShellPath() {
    const x0 = 0.6;
    const y0 = 0.6;
    const x1 = x0 + MAP_FLAG.shellW;
    const y1 = y0 + 83.8;
    const [nL, nR] = bottomNotches();
    return [`M${x0} ${y0}`, `H${x1}`, `V${y1}`, notchPathSeg(nR, y1), notchPathSeg(nL, y1), `H${x0}`, `Z`].join(
      " "
    );
  }
  function woodFacePath() {
    const { woodX: x, yTop: y, woodW: w } = woodCardLayout();
    const y1 = y + 83.8;
    const x1 = x + w;
    const [nL, nR] = bottomNotches();
    return [`M${x} ${y}`, `H${x1}`, `V${y1}`, notchPathSeg(nR, y1), notchPathSeg(nL, y1), `H${x}`, `Z`].join(" ");
  }

  // js/map/svg-defs.js
  function mapSvgDefsHtml(uid2) {
    return `
          <defs>
            <linearGradient id="${uid2}-land" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#8e9b6c"/>
              <stop offset="35%" stop-color="#a39a6e"/>
              <stop offset="70%" stop-color="#8a9a68"/>
              <stop offset="100%" stop-color="#76895e"/>
            </linearGradient>
            <linearGradient id="${uid2}-sea" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#3f5963"/>
              <stop offset="100%" stop-color="#5f7f88"/>
            </linearGradient>
            <radialGradient id="${uid2}-mist" cx="50%" cy="42%" r="62%">
              <stop offset="0%" stop-color="rgba(255,248,230,0.28)"/>
              <stop offset="100%" stop-color="rgba(70,90,55,0.12)"/>
            </radialGradient>
            <radialGradient id="${uid2}-water" cx="12%" cy="18%" r="28%">
              <stop offset="0%" stop-color="rgba(70,120,150,0.28)"/>
              <stop offset="100%" stop-color="rgba(70,120,150,0)"/>
            </radialGradient>
            <radialGradient id="${uid2}-peak" cx="88%" cy="14%" r="24%">
              <stop offset="0%" stop-color="rgba(210,215,220,0.35)"/>
              <stop offset="100%" stop-color="rgba(210,215,220,0)"/>
            </radialGradient>
            <linearGradient id="${uid2}-wood" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#6b4a2e"/>
              <stop offset="35%" stop-color="#8a623c"/>
              <stop offset="70%" stop-color="#734f30"/>
              <stop offset="100%" stop-color="#5c3f28"/>
            </linearGradient>
            <linearGradient id="${uid2}-wood-shine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="rgba(255,230,190,0.14)"/>
              <stop offset="45%" stop-color="rgba(255,230,190,0)"/>
              <stop offset="100%" stop-color="rgba(30,18,8,0.18)"/>
            </linearGradient>
            <filter id="${uid2}-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.03 0.55" numOctaves="3" seed="7" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.09  0 0 0 0 0.04  1.5 0 0 0 -0.55"/>
            </filter>
            <filter id="${uid2}-grain2" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.01 0.16" numOctaves="2" seed="21" result="n"/>
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.68  0 0 0 0 0.4  1.2 0 0 0 -0.55"/>
            </filter>
            <clipPath id="${uid2}-shell">
              <path d="${boardShellPath()}"/>
            </clipPath>
          </defs>`;
  }

  // js/map/compose-stage.js
  function mapWrapOpen({ setupFill = false, rot = 0 } = {}) {
    return `
      <div class="map-wrap${setupFill ? " map-wrap--setup-fill" : ""}" style="--map-rot:${rot}deg">
        <div class="map-layer map-layer--svg" data-map-layer="svg">`;
  }
  function mapSvgOpen({ setupFill = false, uid: uid2 = "m", mapOnly = false } = {}) {
    if (mapOnly)
      return `
        <svg class="map-svg map-svg--only" viewBox="-1 -1 102 87" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa obszar\xF3w" data-map-layer="board">`;
    return `
        <svg class="map-svg${setupFill ? " map-svg--setup-fill" : ""}" viewBox="${setupFill ? -17 : -13} ${setupFill ? -16 : -12.5} ${MAP_FLAG.viewW + (setupFill ? 17 : 13)} ${setupFill ? typeof window !== "undefined" && window.innerWidth <= 760 ? 124.5 : 110 : 105.5}"${setupFill ? ' preserveAspectRatio="xMidYMin meet"' : ""} role="img" aria-label="Mapa obszar\xF3w" data-map-layer="board">`;
  }
  function mapSvgClose({ mapOnly = false } = {}) {
    return `
          ${mapOnly ? "" : `<path class="map-board-outline" d="${boardShellPath()}" fill="none" stroke="#5a4530" stroke-width="0.55"/>`}
        </svg>
        </div>
        <div class="map-layer map-layer--overlay" data-map-layer="overlay" aria-hidden="true"></div>
      </div>`;
  }
  function mapStageOpen({ setupFill = false, hasPopup = false } = {}) {
    return `
    <div class="map-stage${hasPopup ? " map-stage--has-popup" : ""}${setupFill ? " map-stage--setup-fill" : ""}">`;
  }
  function mapStageClose({ popupHtml = null } = {}) {
    return `
      ${popupHtml ? `<div class="map-loc-popup" id="map-loc-popup" role="dialog" aria-live="polite">${popupHtml}</div>` : ""}
    </div>`;
  }

  // js/map/layers/wood-panel.js
  function woodCardPanelSvg(uid2 = "m") {
    const { woodX: x, woodW: w, yTop: y } = woodCardLayout();
    const h = 83.8;
    const face = woodFacePath();
    const notchD = bottomNotches()[0].d;
    const plankH = h / 9;
    const seams = Array.from({ length: 8 }, (_, i) => {
      const yy = y + plankH * (i + 1);
      if (yy > y + h - notchD - 0.3) return "";
      return `<line class="map-wood-seam" x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}"/>`;
    }).join("");
    const grains = [0.12, 0.28, 0.47, 0.63].map(
      (t, i) => `<path class="map-wood-grain" d="M${x + 1.2 + i * 0.15} ${y + h * t} Q${x + w * 0.45} ${y + h * t - 1.2}, ${x + w - 1.4} ${y + h * t + 0.6}" fill="none"/>`
    ).join("");
    return `
    <g class="map-wood-panel" data-map-layer="wood" aria-label="St\xF3\u0142 na karty">
      <path class="map-wood-face" d="${face}" fill="url(#${uid2}-wood)"/>
      <path d="${face}" fill="url(#${uid2}-wood-shine)"/>
      <clipPath id="${uid2}-woodclip"><path d="${face}"/></clipPath>
      <g clip-path="url(#${uid2}-woodclip)" pointer-events="none">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#${uid2}-grain)" opacity="0.6"/>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#${uid2}-grain2)" opacity="0.35"/>
      </g>
      ${seams}
      ${grains}
      <line class="map-wood-join" x1="${x}" y1="${y}" x2="${x}" y2="${y + h}"/>
    </g>`;
  }

  // js/map/slot-registry.js
  var MAP_SLOT = {
    ACTION_POOL: "action-pool",
    ELIXIR: "elixir",
    TROPHY: "trophy",
    MONSTER_FIGHT: "monster-fight",
    GOLD_BANK: "gold-bank",
    DICE_TRAY: "dice-tray"
  };
  var MAP_SLOT_SELECTOR = Object.fromEntries(
    Object.entries(MAP_SLOT).map(([k, v]) => [k, `[data-map-slot="${v}"]`])
  );
  function queryMapSlot(root2, mapSlot) {
    if (!root2 || !mapSlot) return null;
    return root2.querySelector(`[data-map-slot="${mapSlot}"]`);
  }

  // js/school-action-deck-prep.js
  var ACTION_CARD_ASPECT_W = 769;
  var ACTION_CARD_ASPECT_H = 1175;
  var ACTION_DECK_ASSET_V = "10";
  var COMMON_ACTION_DECK_BACK_SRC = "./img/cards/action/common-back.png";
  var COMMON_ACTION_DECK_CARD_COUNT = 90;
  var COMMON_ACTION_DECK_STACK_SIZE = 7;
  var COMMON_ACTION_DECK_ASSET_V = "4";
  var COMMON_ACTION_FACE_VARIANTS = { 0: 4, 1: 1, 2: 2 };
  function commonActionCardFaceSrc(cost, dealIndex = 0) {
    const c = Math.max(0, Math.min(9, Number(cost) || 0));
    const count = COMMON_ACTION_FACE_VARIANTS[c] ?? 1;
    const variant = Math.abs(Number(dealIndex) || 0) % count + 1;
    return `./img/cards/action/by-cost/koszt-${c}-${variant}.png`;
  }
  var ACTION_DECK_SLOT = {
    leftFrac: 0,
    topFrac: 0.19,
    widthFrac: 0.135,
    heightFrac: 0.6
  };
  var ACTION_DECK_BOARD_WIDTH_FRAC = 0.62;
  var ACTION_DECK_CARDS_SHIFT_LEFT_FRAC = 0.11;
  var ACTION_DECK_CARDS_SHIFT_EXTRA_CARD_W_FRAC = 0.5;
  var ACTION_DECK_CARDS_SHIFT_DOWN_FRAC = 0.022;
  var ACTION_DECK_CARD_BOARD_HEIGHT_FRAC = 0.8;
  var ACTION_DECK_HINT_GAP_PX = 6;
  var ACTION_DECK_HINT_EXTRA_GAP_CARD_W_FRAC = 0.48;
  var GUIDE_ACTION_DECK_CARDS = [1, 2, 3, 4, 5, 6, 7].map(
    (n) => `./img/cards/action/niedzwiedz/card-0${n}.png`
  );
  var GUIDE_ACTION_DECK_LOGO = "./img/cards/action/niedzwiedz/logo.png";
  var ACTION_DECK_POOL_SIZE = 10;
  function guideActionDeckShuffleSrcs(poolSize = ACTION_DECK_POOL_SIZE) {
    const back2 = schoolActionDeckBackSrc("niedzwiedz");
    return Array.from({ length: poolSize }, () => back2);
  }
  function guideActionDeckFallbackSrc() {
    return schoolActionDeckBackSrc("niedzwiedz");
  }
  function guideActionDeckLogoHintSrc() {
    return GUIDE_ACTION_DECK_LOGO;
  }
  function guideActionDeckHintCardSrc() {
    return GUIDE_ACTION_DECK_CARDS[0];
  }
  function schoolActionDeckBackSrc(schoolId) {
    const id = canonicalSchoolId(schoolId);
    return `./img/cards/action/${id}-back.png`;
  }
  function schoolActionDeckPrepScenario() {
    return {
      poolSize: ACTION_DECK_POOL_SIZE,
      title: "Talia startowa",
      instruction: "Potasuj 10 kart akcji ze znakiem szko\u0142y (prawy g\xF3rny r\xF3g). U\u0142\xF3\u017C zakryt\u0105 tali\u0119 w wyci\u0119ciu z lewej strony planszetki."
    };
  }

  // js/map/card-field-spec.js
  function htmlCardFitVarsForLip(lipBox) {
    const { unrotated } = cardFitInLipRect({
      x: 0,
      y: 0,
      w: lipBox.width,
      h: lipBox.height
    });
    return { fitRotW: unrotated.w, fitRotH: unrotated.h };
  }
  function mainDeckSeatScaleForPortraitInLip(lipBox, portraitW, portraitH) {
    const { visual } = cardFitInLipRect({
      x: 0,
      y: 0,
      w: lipBox.width,
      h: lipBox.height
    });
    const rw = portraitH > 0 ? visual.w / portraitH : 1;
    const rh = portraitW > 0 ? visual.h / portraitW : 1;
    return Math.min(rw, rh);
  }
  function cardFitInLipRect(lip) {
    const aspect = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
    let uw = lip.h;
    let uh = uw / aspect;
    if (uh > lip.w) {
      uh = lip.w;
      uw = uh * aspect;
    }
    const cx = lip.x + lip.w / 2;
    const cy = lip.y + lip.h / 2;
    return {
      aspect,
      unrotated: { w: uw, h: uh, x: cx - uw / 2, y: cy - uh / 2 },
      visual: { w: uh, h: uw },
      center: { cx, cy }
    };
  }
  function rightColumnCardFieldSpec() {
    const L = woodCardLayout();
    const well = actionDeckSlotSvgRect();
    const lip = actionDeckLipSvgRect();
    const fit = cardFitInLipRect(lip);
    return {
      lipInset: LIP_INSET,
      well,
      lip,
      fit,
      column: {
        x: L.rightSlotX,
        wellW: L.rightSlotW,
        wellH: L.slotH,
        topY: L.rightTopStart,
        gap: L.slotGap,
        count: L.rightCount
      }
    };
  }
  function rightColumnSlotY(columnIndex) {
    const { column } = rightColumnCardFieldSpec();
    return column.topY + columnIndex * (column.wellH + column.gap);
  }

  // js/map/layers/card-slots.js
  function lipRectFromWell(x, y, w, h) {
    return {
      x: x + LIP_INSET,
      y: y + LIP_INSET,
      w: w - 2 * LIP_INSET,
      h: h - 2 * LIP_INSET
    };
  }
  function cardImageInLipSvg(lipR, { className = "map-action-deck-card-svg" } = {}) {
    const { unrotated, center } = cardFitInLipRect(lipR);
    const href = `${COMMON_ACTION_DECK_BACK_SRC}?v=${COMMON_ACTION_DECK_ASSET_V}`;
    return `
        <g class="map-action-deck-card-layer" pointer-events="none">
          <g transform="rotate(-90 ${center.cx} ${center.cy})">
            <image class="${className}" href="${href}" x="${unrotated.x}" y="${unrotated.y}" width="${unrotated.w}" height="${unrotated.h}" preserveAspectRatio="xMidYMid meet"/>
          </g>
        </g>`;
  }
  function woodCardSlotsSvg() {
    const {
      yTop,
      flagH,
      tokenR,
      leftSlotX,
      leftSlotW,
      rightSlotX,
      rightSlotW,
      slotH,
      slotGap,
      rightTopStart,
      woodBottom,
      bottomPad,
      rightCount
    } = woodCardLayout();
    const topStart = yTop + flagH + 1.4;
    const leftBottomH = 3 * slotH + 2 * slotGap;
    const leftBottomStart = woodBottom - bottomPad - leftBottomH;
    const diamondHtml = (x, y, w, h) => {
      const cx = x + w / 2;
      const cy = y + h / 2;
      const rw2 = Math.min(w * 0.22, h * 0.55);
      const rh2 = Math.min(h * 0.38, w * 0.16);
      return `<path class="map-card-diamond" d="M${cx} ${cy - rh2} L${cx + rw2} ${cy} L${cx} ${cy + rh2} L${cx - rw2} ${cy} Z"/>`;
    };
    const CARD_TOKEN_TERRAINS = ["forest", "mountain", "water"];
    const fieldSpec = rightColumnCardFieldSpec();
    const slotHtml = (i, x, y, w, h, withToken, withDiamond = false, terrain = null, mapSlot = null) => {
      const token = withToken ? `<g class="map-token-slot" data-slot="card-token-${i}" data-terrain="${terrain || ""}" aria-label="\u017Beton obszaru \u2014 ${terrain === "forest" ? "Las" : terrain === "water" ? "Woda" : terrain === "mountain" ? "G\xF3ry" : "\u017Beton"}">
          <circle class="map-token-slot-well" cx="${x + w}" cy="${y + h / 2}" r="${tokenR}"/>
          <circle class="map-token-slot-lip" cx="${x + w}" cy="${y + h / 2}" r="${tokenR - 0.45}"/>
        </g>` : "";
      const deckMarker = withDiamond ? `<g class="map-card-deck-marker" aria-hidden="true">${diamondHtml(x, y, w, h)}</g>` : "";
      const mapSlotAttr = mapSlot ? ` data-map-slot="${mapSlot}"` : "";
      const lipClass = withDiamond ? "map-card-slot-lip map-action-deck-lip" : "map-card-slot-lip";
      const lipR = lipRectFromWell(x, y, w, h);
      const cardImg = withDiamond ? cardImageInLipSvg(lipR) : "";
      const foHost = withDiamond ? `
        <foreignObject class="map-action-deck-fo" x="${lipR.x}" y="${lipR.y}" width="${lipR.w}" height="${lipR.h}" overflow="visible">
          <div xmlns="http://www.w3.org/1999/xhtml" class="map-action-deck-fo-host" data-map-slot="action-pool-host"></div>
        </foreignObject>` : "";
      return `
      <g class="map-card-slot${withDiamond ? " map-action-deck-slot" : ""} map-card-slot--right-col" data-slot="${i}"${mapSlotAttr}${withDiamond ? ` data-action-deck="pool"` : ""}${terrain ? ` data-terrain="${terrain}"` : ""} data-well-w="${w}" data-well-h="${h}" data-lip-w="${lipR.w}" data-lip-h="${lipR.h}">
        <rect class="map-card-slot-well" x="${x}" y="${y}" width="${w}" height="${h}" rx="0.5"/>
        <rect class="${lipClass}" x="${lipR.x}" y="${lipR.y}" width="${lipR.w}" height="${lipR.h}" rx="0.3"/>
        ${deckMarker}
        ${cardImg}
        ${foHost}
        ${token}
      </g>`;
    };
    const slots = [];
    for (let i = 0; i < 3; i++) {
      slots.push(
        slotHtml(
          i,
          leftSlotX,
          topStart + i * (slotH + slotGap),
          leftSlotW,
          slotH,
          true,
          false,
          CARD_TOKEN_TERRAINS[i]
        )
      );
    }
    for (let i = 0; i < 3; i++) {
      slots.push(slotHtml(3 + i, leftSlotX, leftBottomStart + i * (slotH + slotGap), leftSlotW, slotH, false));
    }
    const rw = fieldSpec.column.wellW;
    const rh = fieldSpec.column.wellH;
    for (let i = 0; i < rightCount; i++) {
      const y = rightColumnSlotY(i);
      slots.push(
        slotHtml(
          6 + i,
          rightSlotX,
          y,
          rw,
          rh,
          false,
          i === 0,
          null,
          i === 0 ? MAP_SLOT.ACTION_POOL : null
        )
      );
    }
    const [nL, nR] = bottomNotches();
    const notchSlot = (id, label, notch, extraClass, mapSlot) => {
      const w = leftSlotW;
      const h = slotH;
      const x = (notch.x0 + notch.x1) / 2 - w / 2;
      const y = woodBottom - notch.d;
      return `
      <g class="map-card-slot ${extraClass}" data-slot="${id}" data-map-slot="${mapSlot}" aria-label="${label}">
        <rect class="map-card-slot-well ${extraClass}-well" x="${x}" y="${y}" width="${w}" height="${h}" rx="0.45"/>
        <rect class="map-card-slot-lip" x="${x + 0.3}" y="${y + 0.3}" width="${w - 0.6}" height="${h - 0.6}" rx="0.3"/>
      </g>`;
    };
    slots.push(notchSlot("elixir", "Talia eliksir\xF3w", nR, "map-elixir-slot", MAP_SLOT.ELIXIR));
    slots.push(notchSlot("trophy", "Trofea atrybut\xF3w", nL, "map-trophy-slot", MAP_SLOT.TROPHY));
    return `<g class="map-card-slots" data-map-layer="card-slots" aria-label="Pola na karty">${slots.join("")}</g>`;
  }

  // js/map/layers/round-flags.js
  function monsterFlagLayout() {
    const { edgePad, woodX, w: flagW } = MAP_FLAG;
    const { slotX, slotW } = woodCardLayout();
    return [
      { roman: "I", level: 1, x: edgePad },
      { roman: "II", level: 2, x: woodX + edgePad },
      { roman: "III", level: 3, x: slotX + slotW }
    ].map((f) => ({ ...f, cx: f.x + flagW / 2 }));
  }
  function roundFlagSvg(board = null) {
    const active = String(board?.roundFlag || board?.pendingMonsterLevel || "I").toUpperCase();
    const activeRoman = active === "III" || active === "3" ? "III" : active === "II" || active === "2" ? "II" : "I";
    const flags = monsterFlagLayout();
    const { yTop, w, h, notch } = MAP_FLAG;
    const cloth = (roman2, x) => `
    <g class="map-round-flag${roman2 === activeRoman ? " map-round-flag--active" : ""}" transform="translate(${x}, ${yTop})" aria-label="Poziom ${roman2}">
      <path class="map-round-flag-cloth" d="M0,0 L${w},0 L${w},${h - notch} L${w / 2},${h} L0,${h - notch} Z"/>
      <text class="map-round-flag-num" x="${w / 2}" y="${h * 0.52}" text-anchor="middle" dominant-baseline="middle">${roman2}</text>
    </g>`;
    return `<g class="map-round-flags" data-map-layer="round-flags">${flags.map((f) => cloth(f.roman, f.x)).join("")}</g>`;
  }

  // js/map/layers/monster-board.js
  var MONSTER_LEVEL_ART = {
    I: { src: "./img/cards/monster-barghest.webp?v=1", name: "Barghest" },
    II: { src: "./img/cards/monster-bies.webp?v=1", name: "Bies" },
    III: { src: "./img/cards/monster-strzyga.webp?v=1", name: "Strzyga" }
  };
  var TERRAIN_ORDER = ["forest", "mountain", "water"];
  var TERRAIN_LABEL = { forest: "Las", mountain: "G\xF3ry", water: "Woda" };
  function monsterBoardSlotsSvg(monsterRows, uid2) {
    const { yTop, flagH, tokenR, leftSlotX, leftSlotW, slotH, slotGap } = woodCardLayout();
    const topStart = yTop + flagH + 1.4;
    const items = TERRAIN_ORDER.map((terrain, i) => {
      const row = monsterRows.find((r2) => r2.loc.terrain === terrain);
      if (!row) return "";
      const art = MONSTER_LEVEL_ART[row.level] || MONSTER_LEVEL_ART.I;
      const x = leftSlotX;
      const y = topStart + i * (slotH + slotGap);
      const lip = { x: x + LIP_INSET, y: y + LIP_INSET, w: leftSlotW - 2 * LIP_INSET, h: slotH - 2 * LIP_INSET };
      const { unrotated, center } = cardFitInLipRect(lip);
      const tx = x + leftSlotW;
      const ty = y + slotH / 2;
      const r = tokenR - 0.45;
      const clip = `${uid2}-mtok-${terrain}`;
      const title = `${art.name} (poziom ${row.level}) \u2014 ${TERRAIN_LABEL[terrain]}, obszar #${row.loc.number} ${row.loc.name}`;
      return `
      <g class="map-board-monster" data-terrain="${terrain}" data-loc="${row.id}">
        <title>${title}</title>
        <g transform="rotate(-90 ${center.cx} ${center.cy})">
          <image class="map-board-monster-card" href="${art.src}" x="${unrotated.x}" y="${unrotated.y}" width="${unrotated.w}" height="${unrotated.h}" preserveAspectRatio="xMidYMid slice"/>
        </g>
        <clipPath id="${clip}"><circle cx="${tx}" cy="${ty}" r="${r}"/></clipPath>
        <circle class="map-board-monster-token-bg" cx="${tx}" cy="${ty}" r="${r}"/>
        <image href="./img/terrain/${terrain}.png" x="${tx - r}" y="${ty - r}" width="${2 * r}" height="${2 * r}" clip-path="url(#${clip})" preserveAspectRatio="xMidYMid slice"/>
        <circle class="map-board-monster-token-ring" cx="${tx}" cy="${ty}" r="${r}"/>
        <text class="map-board-monster-token-num" x="${tx}" y="${ty + 0.1}" text-anchor="middle" dominant-baseline="middle">${row.loc.number}</text>
        <text class="map-board-monster-lvl" x="${x + 1.1}" y="${y + 2}" >${row.level}</text>
      </g>`;
    });
    return `<g class="map-board-monsters" data-map-layer="board-monsters">${items.join("")}</g>`;
  }

  // js/map/layers/monster-stacks.js
  function hexagonPath(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 180 * (60 * i - 30);
      pts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
    }
    return `M${pts.join(" L")} Z`;
  }
  function monsterLevelStacksSvg() {
    const { yTop } = MAP_FLAG;
    const { slotH } = woodCardLayout();
    const cardH = Math.max(slotH * 1.05, 7.2);
    const cardW = cardH * (419 / 640);
    const deckStep = cardH * 0.06;
    const tokenR = { 1: 2.4, 2: 2.4, 3: 2.4 };
    const layerStep = 2 * 2.4 * 0.1;
    const stacks = monsterFlagLayout().map((f, i) => {
      const cardX = f.cx - cardW / 2;
      const cardY = yTop - cardH - 0.35;
      const tokenCx = f.cx + cardW / 2 + tokenR[f.level] + 2.6;
      const tokenCy = cardY + cardH * 0.55;
      return `
      <g class="map-monster-stack" style="--i:${i}" data-monster-level="${f.level}" data-slot="monster-${f.level}" aria-label="Potwory ${f.roman}">
        <g class="map-card-slot map-monster-card-slot" data-slot="monster-card-${f.level}">
          ${[0, 1, 2, 3, 4].map((k) => `<rect class="map-monster-deck-layer" x="${cardX}" y="${cardY - k * deckStep}" width="${cardW}" height="${cardH}" rx="0.45"/>`).join("")}
          <rect class="map-card-slot-well map-monster-card-well" x="${cardX}" y="${cardY}" width="${cardW}" height="${cardH}" rx="0.45"/>
          <rect class="map-card-slot-lip" x="${cardX + 0.28}" y="${cardY + 0.28}" width="${cardW - 0.56}" height="${cardH - 0.56}" rx="0.3"/>
        </g>
        <g class="map-monster-token" data-slot="monster-token-${f.level}" data-token-level="${f.level}" data-card-hint="Stos zakrytych \u017Ceton\xF3w potwor\xF3w poziomu ${f.roman}. Przy \u201EPotworach na start\u201D bierzesz z jego wierzchu \u017Ceton obszaru potwora; reszta zostaje na stole na ca\u0142\u0105 rozgrywk\u0119.">
          <path class="map-monster-token-shadow" d="${hexagonPath(tokenCx, tokenCy + 0.5, tokenR[f.level])}"/>
          ${[0, 1, 2, 3, 4].map((k) => `<path class="map-monster-token-layer" d="${hexagonPath(tokenCx, tokenCy - k * layerStep, tokenR[f.level])}"/>`).join("")}
          <path class="map-monster-token-well" d="${hexagonPath(tokenCx, tokenCy - 5 * layerStep, tokenR[f.level])}"/>
          <text class="map-monster-token-num" x="${tokenCx}" y="${tokenCy - 5 * layerStep + 0.15}" text-anchor="middle" dominant-baseline="middle">${f.roman}</text>
        </g>
      </g>`;
    });
    return `<g class="map-monster-stacks" data-map-layer="monster-stacks" aria-label="Stosy potwor\xF3w I\u2013III">${stacks.join("")}</g>`;
  }

  // js/map/layers/location-fight.js
  function locationTokensAndFightDeckSvg() {
    const { yTop, woodX } = MAP_FLAG;
    const fightW = 7.6;
    const fightH = 10.6;
    const mapGap = 0.2;
    const rightPad = 0.35;
    const fightX = woodX - fightW - rightPad - 7;
    const fightY = yTop - fightH - mapGap - 1.4;
    const r = 3.15;
    const img2 = r * 2;
    const tokenGap = 7.05;
    const tokenRight = fightX - 0.85 - r;
    const terrains = [
      { id: "forest", label: "Las", file: "forest" },
      { id: "mountain", label: "G\xF3ry", file: "mountain" },
      { id: "water", label: "Woda", file: "water" }
    ].map((t, i, arr) => ({
      ...t,
      x: tokenRight - (arr.length - 1 - i) * tokenGap
    }));
    const cy = yTop - r - mapGap;
    const layers = 6;
    const step = img2 * 0.09;
    const tokens = terrains.map(
      (t, i) => `
      <g class="map-loc-token-stack" style="--i:${i}" data-slot="loc-token-${t.id}" data-terrain="${t.id}" aria-label="\u017Betony obszar\xF3w \u2014 ${t.label}">
        <ellipse class="map-loc-token-shadow" cx="${t.x}" cy="${cy + 0.55}" rx="${r}" ry="${r * 0.92}"/>
        ${Array.from({ length: layers }, (_, k) => {
        const y = cy - k * step;
        const top = k === layers - 1;
        return `<g class="map-loc-token-layer${top ? " is-top" : ""}" style="--k:${k}"><circle class="map-loc-token-well" cx="${t.x}" cy="${y}" r="${r}" fill="none"/><image href="./img/terrain/${t.file}.png" x="${t.x - img2 / 2}" y="${y - img2 / 2}" width="${img2}" height="${img2}" preserveAspectRatio="xMidYMid meet"/></g>`;
      }).join("")}
      </g>`
    ).join("");
    const fight = `
    <g class="map-card-slot map-fight-deck-slot" data-slot="monster-fight" data-map-slot="${MAP_SLOT.MONSTER_FIGHT}" aria-label="Talia walki potwor\xF3w">
      <rect class="map-card-slot-well map-fight-deck-well" x="${fightX}" y="${fightY}" width="${fightW}" height="${fightH}" rx="0.5"/>
      <rect class="map-card-slot-lip" x="${fightX + 0.3}" y="${fightY + 0.3}" width="${fightW - 0.6}" height="${fightH - 0.6}" rx="0.35"/>
      <text class="map-fight-deck-label" x="${fightX + fightW / 2}" y="${fightY + fightH * 0.52}" text-anchor="middle" dominant-baseline="middle">\u2694</text>
    </g>`;
    return `<g class="map-loc-fight-setup" data-map-layer="loc-fight" aria-label="\u017Betony obszar\xF3w i talia walki">${tokens}${fight}</g>`;
  }

  // js/die-faces.js
  var STAR = "50.0,15.0 72.3,83.7 13.9,41.3 86.1,41.3 27.7,83.7 50.0,15.0";
  var SYMBOLS = {
    /* Według instrukcji (s. 5): I — koło z jedną pionową kreską, II — dwa koła współśrodkowe z dwiema kreskami,
       III — trójkąt z trzema kreskami; cyfra rzymska jest też na ścianie (pod symbolem). */
    1: `<circle cx="50" cy="43" r="27"/><path d="M50 30 V56" stroke-width="5"/><text x="50" y="88" text-anchor="middle" class="d-num d-num--sm">I</text>`,
    2: `<circle cx="50" cy="43" r="30"/><circle cx="50" cy="43" r="19"/><path d="M44 33 V53 M56 33 V53" stroke-width="5"/><text x="50" y="88" text-anchor="middle" class="d-num d-num--sm">II</text>`,
    3: `<polygon points="50,12 85,72 15,72"/><path d="M40 46 V64 M50 46 V64 M60 46 V64" stroke-width="5"/><text x="50" y="90" text-anchor="middle" class="d-num d-num--sm">III</text>`,
    4: `<rect x="18" y="18" width="64" height="64" rx="3"/><rect x="28" y="28" width="44" height="44" rx="2"/><text x="50" y="62" text-anchor="middle" class="d-num">IV</text>`,
    5: `<polygon points="${STAR}"/><text x="50" y="63" text-anchor="middle" class="d-num d-num--sm">V</text>`,
    /* VI — sześcioramienna gwiazda (dwa trójkąty) */
    6: `<polygon points="50,12 83,69 17,69"/><polygon points="50,88 17,31 83,31"/><text x="50" y="57" text-anchor="middle" class="d-num d-num--sm">VI</text>`
  };
  var DEMO_DIE_FACES = [2, 4, 6, 3, 5];
  function dieFaceSvgInner(n) {
    const k = Math.max(1, Math.min(6, n));
    return `<rect x="1" y="1" width="98" height="98" rx="16" fill="#15130f"/>
    <rect x="7" y="7" width="86" height="86" rx="11" fill="#e8e1cc" stroke="#f6f1e2" stroke-width="1.5"/>
    <g fill="none" stroke="#15130f" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round">${SYMBOLS[k]}</g>`;
  }
  function dieFaceSvgHtml(n, cls = "") {
    return `<svg class="die-face-svg ${cls}" viewBox="0 0 100 100" aria-hidden="true">${dieFaceSvgInner(n)}</svg>`;
  }

  // js/map/layers/gold-dice.js
  function goldBankAndDiceSvg() {
    const dieSize = 5;
    const baseY = 0.6;
    const x0 = -15.2;
    const spots = [
      [0, 0, 0],
      [6.6, 0, 0],
      [0, 6.6, 0],
      [6.6, 6.6, 0],
      [3.3, 13.2, 0]
    ];
    const dice = spots.map(([dx, dy, rot], i) => {
      const x = x0 + dx;
      const y = baseY + dy;
      return `
      <g class="map-die-slot" data-slot="die-${i}" data-die="${i}" style="--i:${i}">
        <g transform="rotate(${rot} ${x + dieSize / 2} ${y + dieSize / 2})">
          <rect class="map-die-well" x="${x - 0.25}" y="${y - 0.25}" width="${dieSize + 0.5}" height="${dieSize + 0.5}" rx="0.7"/>
          <svg class="map-die-face" x="${x}" y="${y}" width="${dieSize}" height="${dieSize}" viewBox="0 0 100 100">${dieFaceSvgInner(DEMO_DIE_FACES[i])}</svg>
        </g>
      </g>`;
    }).join("");
    const goldR = 2.15;
    const cx = -10.6;
    const cy = baseY + 28.5;
    const coinSpots = [
      [-4.8, 1, 0, 1],
      [-0.6, 1.7, 1, 1],
      [3.8, 0.7, 0, 1],
      [7.6, 1.5, 1, 1],
      [-2.5, -2.2, 0, 1],
      [1.7, -2.7, 1, 1],
      [5.6, -2, 0, 1],
      [-0.3, -5.2, 0, 1],
      [3.4, -4.8, 1, 1]
    ];
    const KINDS = ["gold", "silver", "copper"];
    const golds = coinSpots.map(([dx0, dy], i) => {
      const dx = dx0 * 0.7;
      const data = i < 5 ? ` data-gold="${i}"` : "";
      const kind = KINDS[(i * 2 + (i > 4 ? 1 : 0)) % 3];
      return `
      <g class="map-gold-coin"${data} style="--i:${i}" transform="translate(${cx + dx}, ${cy + dy})">
        <image href="./img/gold/coin-${kind}.png" x="${-goldR}" y="${-goldR}" width="${goldR * 2}" height="${goldR * 2}"/>
      </g>`;
    }).join("");
    const k = typeof window !== "undefined" && window.innerWidth <= 760 ? 1.2 : 1;
    const ox = x0;
    const oy = baseY;
    const scaleAttr = k === 1 ? "" : ` transform="translate(${ox} ${oy}) scale(${k}) translate(${-ox} ${-oy})"`;
    return `
    <g class="map-gold-dice-setup" data-map-layer="gold-dice" aria-label="Bank z\u0142ota i ko\u015Bci"${scaleAttr}>
      <g class="map-dice-tray" data-slot="dice-tray" data-map-slot="${MAP_SLOT.DICE_TRAY}" aria-label="Ko\u015Bci do gry">${dice}</g>
      <g class="map-gold-bank" data-slot="gold-bank" data-map-slot="${MAP_SLOT.GOLD_BANK}" aria-label="Bank z\u0142ota">${golds}</g>
    </g>`;
  }

  // js/map/road-geometry.js
  var locMap = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));
  function forkPoints() {
    const pts = {};
    for (const f of ROAD_FORKS) {
      const sum = f.w.reduce((a2, b2) => a2 + b2, 0);
      let x = 0;
      let y = 0;
      f.members.forEach((id, i) => {
        x += locMap[id].x * (f.w[i] / sum);
        y += locMap[id].y * (f.w[i] / sum);
      });
      pts[f.id] = { x, y };
    }
    const a = pts[ARD_FORK.from];
    const b = locMap[ARD_FORK.to];
    pts[ARD_FORK.id] = { x: a.x + (b.x - a.x) * ARD_FORK.t, y: a.y + (b.y - a.y) * ARD_FORK.t };
    return pts;
  }
  var FORK_POINTS = forkPoints();
  function roadWaypoints(a, b) {
    const pair = /* @__PURE__ */ new Set([a, b]);
    const has = (x, y) => pair.has(x) && pair.has(y);
    let via = null;
    if (has("ard-modron", "beauclair")) via = ["f-skrzyzowanie", ARD_FORK.id];
    else if (has("ard-modron", "gorthur-gvaed")) via = ["f-skrzyzowanie", ARD_FORK.id];
    else if (has("ard-modron", "loc-ichaer")) via = [ARD_FORK.id];
    else {
      const f = ROAD_FORKS.find((g) => g.members.includes(a) && g.members.includes(b));
      if (f) via = [f.id];
    }
    const A = locMap[a];
    const B = locMap[b];
    if (!A || !B) return null;
    const pts = [{ x: A.x, y: A.y }];
    for (const id of via || []) pts.push(FORK_POINTS[id]);
    pts.push({ x: B.x, y: B.y });
    return pts;
  }
  var isSeaOnlyPair = (a, b) => SEA_ONLY.some(([x, y]) => x === a && y === b || x === b && y === a);
  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = h * 31 + str.charCodeAt(i) >>> 0;
    return h;
  }
  var f1 = (n) => Math.round(n * 10) / 10;
  function smoothPath(pts, seed = "", bend = 0.07) {
    if (pts.length === 2) {
      const [p, q] = pts;
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const sign = hash(seed) % 2 ? 1 : -1;
      const k = bend * (0.6 + hash(seed + "k") % 100 / 100 * 0.8) * sign;
      const cx = (p.x + q.x) / 2 - dy * k;
      const cy = (p.y + q.y) / 2 + dx * k;
      return `M${f1(p.x)} ${f1(p.y)} Q${f1(cx)} ${f1(cy)} ${f1(q.x)} ${f1(q.y)}`;
    }
    let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C${f1(c1x)} ${f1(c1y)} ${f1(c2x)} ${f1(c2y)} ${f1(p2.x)} ${f1(p2.y)}`;
    }
    return d;
  }
  var nodeKey = (p) => `${f1(p.x)},${f1(p.y)}`;
  var edgeKey = (p, q) => [nodeKey(p), nodeKey(q)].sort().join("|");
  var tangentCache = null;
  function forkTangents() {
    if (tangentCache) return tangentCache;
    const adj = /* @__PURE__ */ new Map();
    const add = (node, other) => {
      const k = nodeKey(node);
      if (!adj.has(k)) adj.set(k, []);
      const list = adj.get(k);
      const ek = edgeKey(node, other);
      if (list.some((e) => e.ek === ek)) return;
      const dx = other.x - node.x;
      const dy = other.y - node.y;
      const len = Math.hypot(dx, dy) || 1;
      list.push({ ek, d: { x: dx / len, y: dy / len } });
    };
    for (const [a, b] of ROADS) {
      if (isSeaOnlyPair(a, b)) continue;
      const pts = roadWaypoints(a, b);
      if (!pts) continue;
      for (let i = 0; i < pts.length - 1; i++) {
        add(pts[i], pts[i + 1]);
        add(pts[i + 1], pts[i]);
      }
    }
    const forkKeys = new Set(Object.values(FORK_POINTS).map(nodeKey));
    const out = /* @__PURE__ */ new Map();
    for (const [k, list] of adj) {
      if (!forkKeys.has(k) || list.length < 2) continue;
      let best = null;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const dot = list[i].d.x * list[j].d.x + list[i].d.y * list[j].d.y;
          if (!best || dot < best.dot) best = { dot, i, j };
        }
      }
      const A = list[best.i];
      const B = list[best.j];
      let tx = A.d.x - B.d.x;
      let ty = A.d.y - B.d.y;
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl;
      ty /= tl;
      out.set(`${k}#${A.ek}`, { x: tx, y: ty });
      out.set(`${k}#${B.ek}`, { x: -tx, y: -ty });
    }
    tangentCache = out;
    return out;
  }
  function edgeCurve(p, q) {
    const key = edgeKey(p, q);
    const flip = nodeKey(p) > nodeKey(q);
    const lo = flip ? q : p;
    const hi = flip ? p : q;
    const dx = hi.x - lo.x;
    const dy = hi.y - lo.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const tans = forkTangents();
    const tLo = tans.get(`${nodeKey(lo)}#${key}`) || { x: ux, y: uy };
    const tHi = tans.get(`${nodeKey(hi)}#${key}`) || { x: -ux, y: -uy };
    const mag = (salt) => {
      const r = hash(`${key}${salt}`) % 100 / 100;
      const sign = hash(`${key}s${salt}`) % 2 ? 1 : -1;
      return sign * (0.06 + 0.1 * r);
    };
    const k1 = mag("a");
    const k2 = mag("b");
    let c1 = { x: lo.x + tLo.x * len * 0.36 + nx * len * k1, y: lo.y + tLo.y * len * 0.36 + ny * len * k1 };
    let c2 = { x: hi.x + tHi.x * len * 0.36 + nx * len * k2, y: hi.y + tHi.y * len * 0.36 + ny * len * k2 };
    if (flip) [c1, c2] = [c2, c1];
    return ` C${f1(c1.x)} ${f1(c1.y)} ${f1(c2.x)} ${f1(c2.y)} ${f1(q.x)} ${f1(q.y)}`;
  }
  function roadPathD([a, b]) {
    const pts = roadWaypoints(a, b);
    if (!pts) return "";
    let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      d += edgeCurve(pts[i], pts[i + 1]);
    }
    return d;
  }
  var SEA_FORK = { x: 6.5, y: 28 };
  var SEA_TRUNK = [
    null,
    // Kaer Seren (uzupełniane z LOCATIONS)
    { x: 11.5, y: 14.2 },
    { x: 7.4, y: 19 },
    { x: 6.3, y: 25 },
    SEA_FORK,
    // rozwidlenie przy Cidaris
    { x: 8.2, y: 35 },
    { x: 11.2, y: 40.2 },
    null
    // Cintra
  ];
  var SEA_FORK_IDX = 4;
  function seaRoutePaths() {
    const A = locMap["kaer-seren"];
    const trunk = SEA_TRUNK.map((p, i) => i === 0 ? A : i === SEA_TRUNK.length - 1 ? locMap.cintra : p);
    const seg = (i) => {
      const p0 = trunk[i - 1] || trunk[i];
      const p1 = trunk[i];
      const p2 = trunk[i + 1];
      const p3 = trunk[i + 2] || trunk[i + 1];
      return {
        p1,
        p2,
        c1: { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
        c2: { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
      };
    };
    const fwd = (i) => {
      const g = seg(i);
      return ` C${f1(g.c1.x)} ${f1(g.c1.y)} ${f1(g.c2.x)} ${f1(g.c2.y)} ${f1(g.p2.x)} ${f1(g.p2.y)}`;
    };
    const trunkFrom = (from, to) => {
      let d = "";
      for (let i = from; i < to; i++) d += fwd(i);
      return d;
    };
    const start = (p) => `M${f1(p.x)} ${f1(p.y)}`;
    const last = trunk.length - 1;
    return SEA_ROUTES.map(([a, b]) => {
      if (a === "kaer-seren" && b === "novigrad") {
        const B = locMap[b];
        return smoothPath([A, { x: 14.5, y: 21 }, { x: 19.5, y: 25 }, B].map((p) => ({ x: p.x, y: p.y })), `${a}~${b}`);
      }
      if (a === "kaer-seren" && b === "cidaris") {
        return `${start(A)}${trunkFrom(0, SEA_FORK_IDX)}${edgeCurve(SEA_FORK, locMap.cidaris)}`;
      }
      if (a === "kaer-seren" && b === "cintra") return `${start(A)}${trunkFrom(0, last)}`;
      return `${start(locMap.cidaris)}${edgeCurve(locMap.cidaris, SEA_FORK)}${trunkFrom(SEA_FORK_IDX, last)}`;
    });
  }

  // js/map/node-art.js
  function hexPath(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 180 * (60 * i - 30);
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return `M${pts.join(" L")} Z`;
  }
  function terrainGlyphSvg(terrain, cx, cy) {
    const file = terrain === "forest" || terrain === "mountain" || terrain === "water" ? terrain : "wild";
    const d = 6.2;
    return `<image class="map-node-glyph" href="./img/terrain/${file}.png" x="${cx - d / 2}" y="${cy - d / 2}" width="${d}" height="${d}" preserveAspectRatio="xMidYMid meet" pointer-events="none"/>`;
  }

  // js/board.js
  function mapArtHref() {
    const narrow = typeof window !== "undefined" && window.innerWidth <= 760;
    return narrow ? "img/map/mapa-telefon.webp" : "img/map/mapa-komputer.webp";
  }
  var NOW_ACTIONS = [
    { id: "czekam", label: "Czeka" },
    { id: "faza1", label: "Faza I \u2014 ruch" },
    { id: "poker", label: "Poker / akcja obszaru" },
    { id: "walka", label: "Walka" },
    { id: "medytacja", label: "Medytacja" },
    { id: "eksploracja", label: "Eksploracja" },
    { id: "faza3", label: "Faza III \u2014 dob\xF3r/kupno" }
  ];
  function defaultBoard() {
    return {
      rotation: 0,
      tool: "select",
      selectedLoc: null,
      placePlayer: 0,
      /** locId → { count, label?, level? } */
      monsters: {},
      /** { playerIdx, fromId, toId, costId? } — komunikat po przesunięciu pionka */
      movePrompt: null,
      /** Podświetl sąsiadów z tej lokacji (ruch) */
      highlightFrom: null,
      /** Poziom ustawiany przyciskiem I/II/III przed oznaczeniem */
      pendingMonsterLevel: "I",
      /** Komunikat gdy kliknięcie nie może postawić potwora (ten sam teren itd.) */
      placeError: null,
      /** schoolId ostatniego gracza, który zdobył dany poziom reputacji (0–4) */
      repClaim: [null, null, null, null, null],
      /** Flaga poziomu na mapie (I / II / III) */
      roundFlag: "I"
    };
  }
  function noteReputationClaim(board, schoolId, level) {
    if (!board) return;
    if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
      board.repClaim = [null, null, null, null, null];
    }
    const n = Math.min(4, Math.max(0, Math.round(Number(level) || 0)));
    board.repClaim[n] = schoolId || null;
  }
  function ensureReputationClaims(board, roster = []) {
    if (!board) return false;
    if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
      board.repClaim = [null, null, null, null, null];
    }
    const byRep = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    for (const p of roster || []) {
      if (!p) continue;
      const r = Math.min(4, Math.max(0, Math.round(Number(p.reputation) || 0)));
      byRep[r].push(p.schoolId || "wilk");
    }
    let changed = false;
    for (let n = 0; n <= 4; n++) {
      const present = byRep[n];
      if (!present.length) continue;
      const cur = board.repClaim[n];
      const needFresh = n === 0 ? !cur || !present.includes(cur) : !cur;
      if (needFresh) {
        board.repClaim[n] = present[Math.floor(Math.random() * present.length)];
        changed = true;
      }
    }
    return changed;
  }
  function monsterAt(board, locId) {
    const m = board?.monsters?.[locId];
    if (!m || !(m.count > 0)) return null;
    return m;
  }
  function monstersList(board) {
    return Object.entries(board?.monsters || {}).filter(([, m]) => m && m.count > 0).map(([id, m]) => ({ id, loc: locById(id), ...m })).filter((row) => row.loc);
  }
  var MONSTER_TERRAINS = ["forest", "mountain", "water"];
  function locationsForTerrain(terrain) {
    return LOCATIONS.filter(
      (l) => l.terrain === terrain && typeof l.number === "number" && l.number !== 0 && l.id !== "behelt-nar"
    ).sort((a, b) => a.number - b.number);
  }
  function monsterOccupyingTerrain(board, terrain, exceptLocId = null) {
    if (!terrain || !MONSTER_TERRAINS.includes(terrain)) return null;
    for (const row of monstersList(board)) {
      if (exceptLocId && row.id === exceptLocId) continue;
      if (row.loc.terrain === terrain) return row;
    }
    return null;
  }
  function setMonsterForTerrain(board, terrain, locId, { level } = {}) {
    if (!MONSTER_TERRAINS.includes(terrain)) {
      return { ok: false, reason: "Nieznany teren." };
    }
    for (const row of monstersList(board)) {
      if (row.loc.terrain === terrain) delete board.monsters[row.id];
    }
    if (!locId) {
      board.placeError = null;
      return { ok: true, cleared: true };
    }
    const loc = locById(locId);
    if (!loc) return { ok: false, reason: "Nieznana lokacja." };
    if (loc.terrain !== terrain) {
      return {
        ok: false,
        reason: `Lokacja ${loc.name} to ${TERRAIN[loc.terrain]?.label || loc.terrain}, nie ${TERRAIN[terrain]?.label || terrain}.`
      };
    }
    if (loc.number === 0 || loc.id === "behelt-nar") {
      return {
        ok: false,
        reason: "Behelt Nar (0) nie ma \u017Cetonu obszaru \u2014 tu nie stawia si\u0119 potwor\xF3w."
      };
    }
    const lv = level || "I";
    board.monsters[locId] = { count: 1, level: lv, label: `Poz. ${lv}` };
    board.placeError = null;
    board.selectedLoc = locId;
    return { ok: true, placed: true, level: lv, loc };
  }
  function cycleMonsterTerrain(board, terrain, delta) {
    const opts = locationsForTerrain(terrain);
    if (!opts.length) return { ok: false, reason: "Brak lokacji." };
    const cur = monsterOccupyingTerrain(board, terrain);
    let idx = cur ? opts.findIndex((l) => l.id === cur.id) : -1;
    if (idx < 0) idx = delta > 0 ? -1 : 0;
    const next2 = opts[(idx + delta + opts.length) % opts.length];
    const level = cur?.level || "I";
    return setMonsterForTerrain(board, terrain, next2.id, { level });
  }
  function setMonsterTerrainByNumber(board, terrain, number, { level } = {}) {
    const n = Number(number);
    if (!Number.isFinite(n)) return { ok: false, reason: "Podaj numer obszaru." };
    const loc = locationsForTerrain(terrain).find((l) => l.number === n);
    if (!loc) {
      const nums = locationsForTerrain(terrain).map((l) => l.number).join(", ");
      return {
        ok: false,
        reason: `Numer ${n} nie nale\u017Cy do terenu \u201E${TERRAIN[terrain]?.label || terrain}\u201D. Dost\u0119pne: ${nums}.`
      };
    }
    const cur = monsterOccupyingTerrain(board, terrain);
    return setMonsterForTerrain(board, terrain, loc.id, {
      level: level || cur?.level || "I"
    });
  }
  function setMonsterTerrainLevel(board, terrain, level) {
    const cur = monsterOccupyingTerrain(board, terrain);
    if (!cur) {
      return { ok: false, reason: "Najpierw wybierz numer obszaru dla tego terenu." };
    }
    board.monsters[cur.id] = {
      count: 1,
      level,
      label: `Poz. ${level}`
    };
    board.placeError = null;
    return { ok: true };
  }
  function monsterLevelRule(players, firstName = "") {
    if (players <= 1) {
      return { kind: "solo", text: "Solo: po jednym \u017Cetonie z wierzchu stos\xF3w I, II i III \u2014 ka\u017Cdy poziom raz." };
    }
    if (players === 2) {
      return {
        kind: "two",
        text: `2 graczy: dwa potwory poziomu I i jeden poziomu II. ${firstName ? `Pierwszy gracz (${firstName})` : "Pierwszy gracz"} wybiera, na kt\xF3rym terenie stoi poziom II.`
      };
    }
    return {
      kind: "many",
      text: players === 3 ? "3 graczy: trzy potwory poziomu I, po jednym na teren." : `${players} graczy: trzy potwory poziomu I na planszy. ${players === 4 ? "Dodatkowy \u017Ceton I le\u017Cy" : "Dwa dodatkowe \u017Cetony I le\u017C\u0105"} na osobnym stosie obok planszy (krok \u201EDodatki dla 4\u20135 graczy\u201D).`
    };
  }
  function normalizeMonsterLevels(board, players, { prefer = null } = {}) {
    const rule = monsterLevelRule(players).kind;
    const rows = MONSTER_TERRAINS.map((t) => ({ t, cur: monsterOccupyingTerrain(board, t) })).filter((r) => r.cur);
    const setLv = (r, level) => {
      board.monsters[r.cur.id] = { count: 1, level, label: `Poz. ${level}` };
    };
    if (rule === "many") {
      rows.forEach((r) => setLv(r, "I"));
    } else if (rule === "two") {
      let seenII = false;
      const ordered = prefer ? [...rows.filter((r) => r.t === prefer), ...rows.filter((r) => r.t !== prefer)] : rows;
      ordered.forEach((r) => {
        if (r.cur.level === "II" && !seenII) seenII = true;
        else setLv(r, "I");
      });
    } else {
      const used = /* @__PURE__ */ new Set();
      const ordered = prefer ? [...rows.filter((r) => r.t === prefer), ...rows.filter((r) => r.t !== prefer)] : rows;
      ordered.forEach((r) => {
        let lv = r.cur.level;
        if (!lv || used.has(lv)) lv = ["I", "II", "III"].find((x) => !used.has(x)) || "I";
        used.add(lv);
        setLv(r, lv);
      });
    }
  }
  function chooseMonsterLevel(board, terrain, level, players) {
    const cur = monsterOccupyingTerrain(board, terrain);
    if (!cur) return { ok: false, reason: "Najpierw wybierz numer obszaru dla tego terenu." };
    const rule = monsterLevelRule(players).kind;
    if (rule === "many") return { ok: true };
    const old = cur.level || "I";
    board.monsters[cur.id] = { count: 1, level, label: `Poz. ${level}` };
    if (rule === "solo") {
      MONSTER_TERRAINS.filter((t) => t !== terrain).forEach((t) => {
        const o = monsterOccupyingTerrain(board, t);
        if (o && o.level === level) board.monsters[o.id] = { count: 1, level: old, label: `Poz. ${old}` };
      });
    }
    normalizeMonsterLevels(board, players, { prefer: terrain });
    board.placeError = null;
    return { ok: true };
  }
  function sanitizeMonstersUniqueTerrain(board) {
    if (!board?.monsters) return board;
    const seen = /* @__PURE__ */ Object.create(null);
    for (const id of Object.keys(board.monsters)) {
      const m = board.monsters[id];
      if (!m || !(m.count > 0)) {
        delete board.monsters[id];
        continue;
      }
      const loc = locById(id);
      if (!loc || !MONSTER_TERRAINS.includes(loc.terrain) || loc.number === 0 || loc.id === "behelt-nar") {
        delete board.monsters[id];
        continue;
      }
      m.count = 1;
      if (seen[loc.terrain]) {
        delete board.monsters[id];
        continue;
      }
      seen[loc.terrain] = id;
    }
    return board;
  }
  function monsterEncounterHtml(loc, monster, { inFight = false } = {}) {
    if (!loc || !monster) return "";
    const lvl = monster.level ? ` poziom ${escapeHtml2(String(monster.level))}` : "";
    const label = monster.label ? ` \u2014 ${escapeHtml2(monster.label)}` : "";
    return `
    <div class="guide-box guide-monster-hit" role="status">
      <p class="step-kicker" style="margin:0">${ICO.monster()} Potw\xF3r na polu</p>
      <h3 style="margin:0.25rem 0 0.4rem">Na <strong>${escapeHtml2(loc.name)}</strong> stoi potw\xF3r${lvl}${label}</h3>
      ${inFight ? `<p class="lead" style="margin:0">Walczysz z potworem z <strong>tego samego obszaru</strong>, na kt\xF3rym stoisz. Ustaw poni\u017Cej swoje karty, a na ko\u0144cu wybierz wynik walki.</p>` : `<p class="lead" style="margin:0"><strong>Nie musisz walczy\u0107.</strong> Instrukcja: w fazie II <em>mo\u017Cesz</em> walczy\u0107 z potworem na tym samym obszarze \u2014 albo wybra\u0107 medytacj\u0119 albo eksploracj\u0119.</p>
      <p class="note" style="margin:0.45rem 0 0">Teraz jeste\u015B w fazie I: akcje obszaru / zadanie / kolejny ruch. Walka dopiero gdy w fazie II wybierzesz \u201EWalka\u201D.</p>`}
    </div>
  `;
  }
  var LEVEL_ORDER = ["I", "II", "III"];
  function normalizeMonsterLevel(level) {
    const s = String(level || "I").toUpperCase();
    if (s === "1" || s === "I") return "I";
    if (s === "2" || s === "II") return "II";
    if (s === "3" || s === "III") return "III";
    return LEVEL_ORDER.includes(s) ? s : "I";
  }
  function nextMonsterLevelAfterDefeat(level) {
    const lv = normalizeMonsterLevel(level);
    if (lv === "I") return "II";
    return "III";
  }
  function spareLevelOneCount(board, players) {
    return board?.spareI ?? Math.max(0, (players || 1) - 3);
  }
  function monsterFightOutcomePlan({ kind, isSolo: isSolo5, loc, monster, spare = 0 }) {
    const level = normalizeMonsterLevel(monster?.level);
    const terrain = loc?.terrain || null;
    const terrainLabel = terrain ? TERRAIN[terrain]?.label || terrain : "?";
    const locName = loc?.name || "?";
    if (kind === "loss") {
      return {
        kind,
        removeMonster: false,
        needsSpawn: false,
        spawnLevel: null,
        terrain,
        terrainLabel,
        oldLevel: level,
        title: "Kl\u0119ska",
        summary: `Potw\xF3r zostaje na <strong>${escapeHtml2(locName)}</strong> (poz. ${escapeHtml2(
          level
        )}). Przy nast\u0119pnej walce ma pe\u0142n\u0105 tali\u0119. We\u017A trop terenu \u201E${escapeHtml2(
          terrainLabel
        )}\u201D (je\u015Bli go nie masz) i 1 kart\u0119 kosztu 0 na odrzucone; w tej turze w fazie III dobierasz do 2 kart (zamiast 3). Bez z\u0142ota, trofeum i reputacji.`,
        spawnHint: null
      };
    }
    if (kind === "drive") {
      return {
        kind,
        removeMonster: true,
        needsSpawn: true,
        spawnLevel: level,
        terrain,
        terrainLabel,
        oldLevel: level,
        title: "Odp\u0119dzenie",
        summary: `Zdejmij \u017Ceton z <strong>${escapeHtml2(locName)}</strong>. +2 z\u0142ota; \u017Ceton na stos odp\u0119dzonych; karta potwora na wsp\xF3lny stos odrzuconych potwor\xF3w; 1 karta kosztu 0 z puli na odrzucone. Bez trofeum, reputacji i zm\u0119czenia.`,
        spawnHint: `Nowy potw\xF3r: <strong>poziom ${escapeHtml2(
          level
        )}</strong> (ten sam), teren <strong>${escapeHtml2(
          terrainLabel
        )}</strong> \u2014 dobierz \u017Ceton obszaru tego terenu i wpisz jego numer poni\u017Cej. Gdy stos tego poziomu jest pusty, zr\xF3b nowy z \u017Ceton\xF3w odp\u0119dzonych.`
      };
    }
    if (isSolo5) {
      return {
        kind,
        removeMonster: true,
        needsSpawn: false,
        spawnLevel: null,
        terrain,
        terrainLabel,
        oldLevel: level,
        title: "Pokonanie (solo)",
        summary: `Zdejmij \u017Ceton z <strong>${escapeHtml2(
          locName
        )}</strong>. +2 z\u0142ota, trofeum, +reputacja, zm\u0119czenie. <strong>Solo: nie dobierasz nowego potwora</strong> po pokonaniu.`,
        spawnHint: null
      };
    }
    const useSpare = level === "I" && spare > 0;
    const nextLv = useSpare ? "I" : nextMonsterLevelAfterDefeat(level);
    return {
      usesSpare: useSpare,
      kind,
      removeMonster: true,
      needsSpawn: true,
      spawnLevel: nextLv,
      terrain,
      terrainLabel,
      oldLevel: level,
      title: "Pokonanie",
      summary: `Zdejmij \u017Ceton z <strong>${escapeHtml2(
        locName
      )}</strong>. +2 z\u0142ota, karta potwora pod planszetk\u0119 jako trofeum, +reputacja, zm\u0119czenie. \u017Beton potwora do pude\u0142ka; jego \u017Ceton obszaru, powi\u0105zane tropy i zadania tropienia wracaj\u0105 zakryte do stos\xF3w i tasujesz je.`,
      spawnHint: `Nowy potw\xF3r: <strong>poziom ${escapeHtml2(
        nextLv
      )}</strong> (${escapeHtml2(level)}\u2192${escapeHtml2(
        nextLv
      )}), teren <strong>${escapeHtml2(
        terrainLabel
      )}</strong> \u2014 dobierz \u017Ceton obszaru tego samego terenu i wpisz numer poni\u017Cej.${useSpare ? " Pokona\u0142e\u015B poziom I, a obok planszy le\u017Cy dodatkowy \u017Ceton I \u2014 wchodzi on zamiast poziomu II." : ""} Gdy stos tego poziomu jest pusty, zr\xF3b nowy z \u017Ceton\xF3w odp\u0119dzonych.`
    };
  }
  function monsterSpawnSlotHtml(board, { terrain, level }) {
    if (!terrain || !MONSTER_TERRAINS.includes(terrain)) return "";
    const t = TERRAIN[terrain];
    const opts = locationsForTerrain(terrain);
    const cur = monsterOccupyingTerrain(board, terrain);
    const num = cur?.loc?.number;
    const name = cur?.loc?.name || "\u2014 ustaw numer z \u017Cetonu \u2014";
    const lv = normalizeMonsterLevel(level || cur?.level || "I");
    return `
    <div class="monster-terrain-slot is-filled monster-spawn-slot" data-terrain-slot="${terrain}">
      <div class="monster-terrain-head">
        <span class="monster-terrain-ico">${terrainIcon(terrain)}</span>
        <strong>${escapeHtml2(t.label)}</strong>
        <span class="monster-terrain-meta">${escapeHtml2(name)} \xB7 poz. ${escapeHtml2(lv)}</span>
      </div>
      <div class="monster-terrain-pick" role="group" aria-label="Numer nowego obszaru">
        <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="-1" title="Poprzedni">\u25C0</button>
        <input type="number" class="monster-num-input" data-monster-num="${terrain}" min="0" max="18" inputmode="numeric" value="${num != null ? escapeHtml2(String(num)) : ""}" placeholder="#" aria-label="Numer obszaru" />
        <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="1" title="Nast\u0119pny">\u25B6</button>
      </div>
      <p class="note monster-terrain-hint">Poziom ustawiony na <strong>${escapeHtml2(
      lv
    )}</strong> \xB7 numery: ${opts.map((l) => l.number).join(", ")}</p>
    </div>
  `;
  }
  function monstersPanelHtml(board, players = 1, firstName = "", { live = false } = {}) {
    const rule = monsterLevelRule(players, firstName);
    const levels = live ? ["I", "II", "III"] : rule.kind === "solo" ? ["I", "II", "III"] : rule.kind === "two" ? ["I", "II"] : [];
    const slots = MONSTER_TERRAINS.map((terrain) => {
      const t = TERRAIN[terrain];
      const opts = locationsForTerrain(terrain);
      const cur = monsterOccupyingTerrain(board, terrain);
      const num = cur?.loc?.number;
      const name = cur?.loc?.name || "\u2014 wybierz numer \u2014";
      const level = cur?.level || "I";
      const filled = Boolean(cur);
      return `
      <details class="monster-terrain-slot ${filled ? "is-filled" : "is-empty"}" data-terrain-slot="${terrain}" open>
        <summary class="monster-terrain-head">
          <span class="monster-terrain-ico">${terrainIcon(terrain)}</span>
          <strong>${escapeHtml2(t.label)}</strong>
          <span class="monster-terrain-meta">${filled ? escapeHtml2(name) : "brak \u017Cetonu"}</span>
        </summary>
        <div class="monster-terrain-pick" role="group" aria-label="Numer obszaru: ${escapeHtml2(t.label)}">
          <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="-1" title="Poprzedni obszar">\u25C0</button>
          <input type="number" class="monster-num-input" data-monster-num="${terrain}" min="0" max="18" inputmode="numeric" value="${num != null ? escapeHtml2(String(num)) : ""}" placeholder="#" aria-label="Numer obszaru ${escapeHtml2(t.label)}" />
          <button type="button" class="btn btn-secondary monster-num-btn" data-monster-cycle="${terrain}" data-delta="1" title="Nast\u0119pny obszar">\u25B6</button>
          <button type="button" class="btn btn-secondary" data-monster-terrain-clear="${terrain}" ${filled ? "" : "disabled"}>Usu\u0144</button>
        </div>
        <div class="monster-terrain-levels" role="group" aria-label="Poziom potwora ${escapeHtml2(t.label)}">
          ${levels.length ? levels.map(
        (lv) => `<button type="button" class="btn ${filled && level === lv ? "btn-primary" : "btn-secondary"}" data-monster-terrain-level="${terrain}" data-level="${lv}" ${filled ? "" : "disabled"}>Poz. ${lv}</button>`
      ).join("") : `<span class="note">Poziom <strong>I</strong> (sta\u0142y)</span>`}
        </div>
        <p class="note monster-terrain-hint">Numery ${opts.map((l) => l.number).join(", ")}</p>
      </details>`;
    }).join("");
    return `
    <div class="monsters-panel">
      <h3>${ICO.monster()} Potwory na mapie</h3>
      ${live ? `<p class="note" style="margin:0">Podaj numer obszaru z \u017Cetonu (strza\u0142ki albo wpisz) i prawdziwy poziom potwora.</p>` : `<p class="lead" style="margin:0"><strong>${escapeHtml2(rule.text)}</strong></p>
      <p class="lead" style="margin:0.35rem 0 0">Trzy \u017Cetony obszar\xF3w = <strong>3 r\xF3\u017Cne tereny</strong>. Podaj <strong>numer</strong> z \u017Cetonu (strza\u0142ki albo wpisz) \u2014 drugi potw\xF3r na ten sam teren jest niemo\u017Cliwy. Szko\u0142a (np. Kaer Seren) jest OK, je\u015Bli tak wysz\u0142o na \u017Cetonie; <strong>Behelt Nar (0)</strong> nie ma \u017Cetonu.</p>`}
      ${board.placeError ? `<p class="warn" style="margin:0.45rem 0 0" role="alert">${escapeHtml2(board.placeError)}</p>` : ""}
      <div class="monster-terrain-grid">${slots}</div>
      ${live ? "" : `<p class="note" style="margin:0.45rem 0 0">Walka w fazie II jest <strong>opcjonalna</strong> \u2014 tylko gdy \u017Ceton stoi na Twoim polu.</p>`}
    </div>
  `;
  }
  function ensurePlayerTrack(p, startCards = 5, startGold = 3) {
    if (typeof p.reputation !== "number") p.reputation = 0;
    if (typeof p.cards !== "number") p.cards = startCards;
    if (typeof p.gold !== "number") p.gold = startGold;
    if (!p.locationId) p.locationId = null;
    if (!p.nowDoing) p.nowDoing = "czekam";
    if (typeof p.elixirs !== "number") p.elixirs = 0;
    if (!Array.isArray(p.quests)) p.quests = [];
    if (!p.attrs || typeof p.attrs !== "object") {
      p.attrs = { attack: 1, defense: 1, alchemy: 1, specialty: 1, level: 1 };
    }
    if (typeof p.shield !== "number") p.shield = p.attrs.defense || 1;
    if (!Array.isArray(p.attrTrophies)) p.attrTrophies = [];
    if (!p.trails || typeof p.trails !== "object") {
      p.trails = { forest: null, mountain: null, water: null };
    }
    if (typeof p.resourcesApplied !== "boolean") p.resourcesApplied = false;
    return p;
  }
  function handAfterFatigue(cards, rep) {
    const lose = fatigueForReputation(rep);
    const after = Math.max(0, cards - lose);
    return { lose, after, before: cards };
  }
  function phase3DrawHint(cardsInHand, target = 3) {
    const phase3Target = target;
    const discardTo = 3;
    const hardLimit = 7;
    const afterDiscardAssume = Math.min(cardsInHand, discardTo);
    const need = Math.max(0, phase3Target - afterDiscardAssume);
    return {
      limit: hardLimit,
      phase3Target,
      drawUpTo: need,
      afterDraw: Math.min(afterDiscardAssume, phase3Target) + need,
      note: cardsInHand > discardTo ? `Masz ${cardsInHand} \u2192 najpierw odrzucasz ${cardsInHand - discardTo} (zostaje ${discardTo}), ${need ? `dobierasz ${need}, ` : "nic nie dobierasz, "}potem kupujesz 1 (limit r\u0119ki 7). Mo\u017Cesz te\u017C odrzuci\u0107 wi\u0119cej, \u017Ceby wymieni\u0107 karty.` : cardsInHand < phase3Target ? `Dobierz do ${phase3Target} na r\u0119ce: +${need} kart(y), potem kup 1 z puli (limit r\u0119ki 7).` : `Masz ${cardsInHand}${cardsInHand === phase3Target ? " \u2014 nie musisz nic odrzuca\u0107 ani dobiera\u0107" : ""}. Mo\u017Cesz te\u017C odrzuci\u0107 wi\u0119cej kart (wymiana), potem dobierz do ${phase3Target} na r\u0119ce i kup 1.`
    };
  }
  function escapeXml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var SCHOOL_MEDAL_BG = {
    wilk: "#2b2b2b",
    gryf: "#c08a1c",
    niedzwiedz: "#b8362d",
    kot: "#1f2b4d",
    zmija: "#3f6d3a",
    mantikora: "#c8641f"
  };
  function mapSvgHtml(board, roster, {
    schoolById: schoolById5,
    highlightFromId,
    showDisclaimer = false,
    popupHtml = null,
    setupCoachPhase = null,
    setupPreview = false,
    setupMapPawns = false,
    mapOnly = false,
    activeIdx = null,
    tableMonsters = false
  } = {}) {
    const setupLite = (setupPreview || setupCoachPhase != null) && !setupMapPawns;
    const setupFill = setupPreview || setupMapPawns || setupCoachPhase != null;
    const locMap2 = Object.fromEntries(LOCATIONS.map((l) => [l.id, l]));
    const fromId = highlightFromId || board.highlightFrom || null;
    const reachable = new Set(fromId ? neighborsOf(fromId) : []);
    const isSeaOnly = (a, b) => SEA_ONLY.some(([x, y]) => x === a && y === b || x === b && y === a);
    const roadSeg = ([a, b], cls) => {
      if (!locMap2[a] || !locMap2[b] || isSeaOnly(a, b)) return "";
      const lit = fromId && (a === fromId && reachable.has(b) || b === fromId && reachable.has(a));
      return `<path d="${roadPathD([a, b])}" fill="none" class="${cls}${lit ? " map-road-lit" : ""}" />`;
    };
    const roadsUnder = ROADS.map((pair) => roadSeg(pair, "map-road-under")).join("");
    const roads = ROADS.map((pair) => roadSeg(pair, "map-road")).join("");
    const seaD = seaRoutePaths();
    const seaRoutes = SEA_ROUTES.map(([a, b], i) => {
      const lit = fromId && (a === fromId && reachable.has(b) || b === fromId && reachable.has(a));
      return `<path d="${seaD[i]}" fill="none" class="map-sea-route${lit ? " map-sea-route-lit" : ""}" />`;
    }).join("");
    const rot = board.rotation || 0;
    const labelUpright = -rot;
    const uid2 = `m${Math.random().toString(36).slice(2, 9)}`;
    const numBadges = LOCATIONS.map((loc) => {
      if (typeof loc.number !== "number") return "";
      return `<g class="map-num-badge" transform="translate(${loc.x + 2.15},${loc.y + 2.15})"><g class="map-num-badge-in">
        <circle r="1.3" fill="#1e1a14" stroke="#d6be80" stroke-width="0.22"/>
        <text y="0.55" text-anchor="middle" class="map-num map-num--badge">${loc.number}</text>
      </g></g>`;
    }).join("");
    const nodes = LOCATIONS.map((loc) => {
      const t = TERRAIN[loc.terrain] || TERRAIN.forest;
      const fill = t.color;
      const selected = board.selectedLoc === loc.id ? " map-node-selected" : "";
      const here = fromId === loc.id ? " map-node-here" : "";
      const reach = reachable.has(loc.id) ? " map-node-reach" : "";
      const terrainClass = ` map-node--${loc.terrain || "forest"}`;
      const monsters = board.monsters[loc.id];
      const witches = roster.map((p, i) => ({ p, i })).filter(({ p }) => p.locationId === loc.id);
      const numLabel = typeof loc.number === "number" ? String(loc.number) : "";
      const name = String(loc.name || "");
      const nameLen = name.length;
      const fontPx = nameLen >= 12 ? 1.2 : nameLen >= 9 ? 1.32 : 1.45;
      const sidePad = 1.7;
      const labelW = Math.min(24, Math.max(7.2, nameLen * fontPx * 0.66 + sidePad * 2));
      const labelH = 2.15;
      const labelX = -labelW / 2;
      const labelY = -labelH / 2;
      const clipId = `${uid2}-lbl-${loc.id}`;
      const clipPad = 0.55;
      const isWild = loc.terrain === "wild" || loc.id === "behelt-nar";
      const flip = loc.x > 84;
      const monX = loc.x + (flip ? -6.2 : 6.2);
      const monsterBadge = monsters ? `<g class="map-monster-badge map-monster-badge--${loc.terrain}" transform="translate(${monX},${loc.y + 0.4}) rotate(${labelUpright})">
           <title>Potw\xF3r poziomu ${escapeXml(normalizeMonsterLevel(monsters.level))} \u2014 obszar #${escapeXml(String(loc.number))} ${escapeXml(String(loc.name || ""))}</title>
           <path d="${hexPath(0, 0, 3.15)}" fill="#6b3a2f" stroke="#f0e6d2" stroke-width="0.4"/>
           <path d="${hexPath(0, 0, 2.5)}" fill="none" stroke="rgba(240,230,210,0.35)" stroke-width="0.25"/>
           <text y="0.85" text-anchor="middle" class="map-badge-text map-monster-lvl">${escapeXml(normalizeMonsterLevel(monsters.level))}</text>
           ${(monsters.count || 1) > 1 ? `<circle cx="2.4" cy="-2.4" r="1.25" fill="#f0e6d2" stroke="#6b3a2f" stroke-width="0.25"/><text x="2.4" y="-1.85" text-anchor="middle" class="map-monster-count">${escapeXml(String(monsters.count))}</text>` : ""}
         </g>` : "";
      const setupSchoolPawns = setupMapPawns && loc.school ? (() => {
        const here2 = (roster || []).map((p, i) => ({ p, i })).filter(({ p }) => schoolStartId(p.schoolId) === loc.id);
        return here2.map(({ p, i }, idx) => {
          const sid = p.schoolId || "wilk";
          const dx = (idx - (here2.length - 1) / 2) * 5.2;
          const num = (String(p.name || "").match(/(\d+)\s*$/) || [])[1] || String(i + 1);
          return `<g class="map-setup-school-pawn" data-player="${i}" transform="translate(${loc.x + dx * 1.9},${Math.min(loc.y + 10.2, 79.6)}) scale(1.5)">
            ${pawnBaseSvg(SCHOOL_COLOR[sid] || "#888888", 2.7, escapeXml(num))}
            ${pawnFigureSvg(sid, 2.7, 'style="filter:drop-shadow(0 0 0.18px #000) drop-shadow(0 0.15px 0.2px rgba(0,0,0,.7))"')}
          </g>`;
        }).join("");
      })() : "";
      const witchBadges = setupSchoolPawns ? setupSchoolPawns : mapOnly || setupLite || loc.school ? "" : witches.map(({ i }, idx) => {
        const ox = flip ? -10.4 - idx * 2.5 : -6 - idx * 2.5;
        return `<g class="map-witch-pawn" transform="translate(${loc.x + ox},${loc.y + 0.6}) rotate(${labelUpright})">
          <circle r="1.7" fill="#244833" stroke="#d4b05a" stroke-width="0.35"/>
          <text y="0.7" text-anchor="middle" class="map-badge-text">${i + 1}</text>
        </g>`;
      }).join("");
      const schoolMedal = loc.school ? `<g class="map-school-medal" transform="translate(${loc.x + (loc.x > 84 ? 4.9 : -4.9)},${loc.y - 1.2})">
           <circle r="2.35" fill="${SCHOOL_MEDAL_BG[loc.school] || "#444"}" stroke="#f4ebd6" stroke-width="0.4"/>
           <image href="${schoolRepTokenSrc(loc.school)}?v=${MAP_PREP_PAWN_ASSET_V}" x="-1.75" y="-1.75" width="3.5" height="3.5" preserveAspectRatio="xMidYMid meet"/>
         </g>` : "";
      const disc = `<ellipse cx="${loc.x}" cy="${loc.y + 2.3}" rx="2.8" ry="0.85" fill="rgba(20,16,10,0.3)"/>
        <circle class="map-node-soft" cx="${loc.x}" cy="${loc.y}" r="3.5" fill="${isWild ? "#7a6b4a" : fill}" opacity="0.2"/>
        <circle class="map-node-disc" cx="${loc.x}" cy="${loc.y}" r="2.7" fill="${isWild ? "#6f6a4a" : fill}" stroke="#f4ebd6" stroke-width="0.45"/>
        <circle cx="${loc.x}" cy="${loc.y}" r="2.2" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.3"/>
        ${terrainGlyphSvg(isWild ? "wild" : loc.terrain, loc.x, loc.y)}
        ${schoolMedal}`;
      return `
      <g class="map-node${terrainClass}${selected}${here}${reach}" data-loc="${loc.id}" style="cursor:pointer">
        ${reach ? `<circle cx="${loc.x}" cy="${loc.y}" r="4.1" fill="none" stroke="#b8923e" stroke-width="0.5" stroke-dasharray="1.1 0.7" opacity="0.95"/>` : ""}
        ${disc}
        
        <g class="map-label-g" transform="translate(${loc.x}, ${loc.y - 4}) rotate(${labelUpright})">
          <clipPath id="${clipId}"><rect x="${labelX + clipPad}" y="${labelY}" width="${labelW - clipPad * 2}" height="${labelH}" rx="0.25"/></clipPath>
          <rect class="map-label-bg" x="${labelX}" y="${labelY}" width="${labelW}" height="${labelH}" rx="0.35"/>
          <text y="0" text-anchor="middle" dominant-baseline="central" class="map-label" style="font-size:${fontPx}px" clip-path="url(#${clipId})">${escapeXml(name)}</text>
        </g>
        ${monsterBadge}
        ${witchBadges}
      </g>`;
    }).join("");
    return `
    ${mapStageOpen({ setupFill, hasPopup: Boolean(popupHtml) })}
      ${mapWrapOpen({ setupFill, rot })}
      ${mapSvgOpen({ setupFill, uid: uid2, mapOnly })}
          ${mapSvgDefsHtml(uid2)}
          <g class="map-board-united"${mapOnly ? "" : ` clip-path="url(#${uid2}-shell)"`}>
            <g class="map-land" data-map-layer="land">
              <rect class="map-board-face" x="0.6" y="0.6" width="99.4" height="83.8" fill="#2d4a2e"/>
              <image class="map-board-art" href="${mapArtHref()}" x="0" y="0" width="100" height="85" preserveAspectRatio="none" pointer-events="none"/>
              <g class="map-sea-routes">${seaRoutes}</g>
              <g class="map-roads-under">${roadsUnder}</g>
              <g class="map-roads">${roads}</g>
              <g class="map-nodes">${nodes}</g>
              <g class="map-num-badges" pointer-events="none">${numBadges}</g>
              ${setupLite && !setupMapPawns ? "" : reputationTrackSvg(roster, board, { useTokenArt: setupMapPawns })}
            </g>
            ${mapOnly ? "" : `${woodCardPanelSvg(uid2)}${woodCardSlotsSvg()}${tableMonsters ? monsterBoardSlotsSvg(monstersList(board), uid2) : ""}${roundFlagSvg(board)}`}
          </g>
          ${mapOnly ? mapPawnsLayerSvg(roster, activeIdx) : ""}
          ${/* Stosy potworów i żetony leżą NAD planszą (y < 0) — poza maską kształtu planszy, inaczej są ucięte. */
    ""}
          ${setupCoachPhase != null && setupCoachPhase >= 6 ? monsterLevelStacksSvg() : ""}
          ${setupCoachPhase != null && setupCoachPhase >= 7 ? locationTokensAndFightDeckSvg() : ""}
          ${setupCoachPhase != null && setupCoachPhase >= 8 ? goldBankAndDiceSvg() : ""}
      ${mapSvgClose({ mapOnly })}
      ${mapStageClose({ popupHtml })}
    ${showDisclaimer ? `<p class="note">Schemat: numery 0\u201318, tereny i drogi.</p>` : ""}
  `;
  }
  function mapPawnsLayerSvg(roster, activeIdx) {
    const byLoc = {};
    (roster || []).forEach((p, i) => {
      const id = p.locationId || schoolStartId(p.schoolId);
      if (!id) return;
      (byLoc[id] = byLoc[id] || []).push(i);
    });
    const out = [];
    Object.entries(byLoc).forEach(([id, list]) => {
      const loc = LOCATIONS.find((l) => l.id === id);
      if (!loc) return;
      list.sort((a, b) => (a === activeIdx) - (b === activeIdx));
      const n = list.length;
      list.forEach((i, k) => {
        const p = roster[i];
        const sid = p.schoolId || "wilk";
        const num = (String(p.name || "").match(/(\d+)\s*$/) || [])[1] || String(i + 1);
        const dx = (k - (n - 1) / 2) * 5.4;
        const x = Math.min(95, Math.max(5, loc.x + dx));
        const y = Math.min(81.5, loc.y + 5.6);
        const me = i === activeIdx;
        out.push(`<g class="map-pawn${me ? " map-pawn--me" : ""}" data-player="${i}" transform="translate(${x},${y}) scale(${me ? 1.45 : 1.25})" pointer-events="none">
        ${me ? `<ellipse cx="0" cy="0.3" rx="4.6" ry="2" fill="none" stroke="#f3d57a" stroke-width="0.5" class="map-pawn-glow"/>` : ""}
        ${pawnBaseSvg(SCHOOL_COLOR[sid] || "#888888", 2.7, escapeXml(num))}
        ${pawnFigureSvg(sid, 2.7, 'style="filter:drop-shadow(0 0 0.18px #000) drop-shadow(0 0.15px 0.2px rgba(0,0,0,.7))"')}
      </g>`);
      });
    });
    return `<g class="map-pawns">${out.join("")}</g>`;
  }
  var SCHOOL_REP_COLOR = {
    wilk: "#3a2210",
    gryf: "#6e5410",
    niedzwiedz: "#541010",
    kot: "#142448",
    zmija: "#14341c",
    mantikora: "#5c2c0c"
  };
  function schoolRepFill(schoolId) {
    return SCHOOL_REP_COLOR[schoolId] || SCHOOL_REP_COLOR.wilk;
  }
  function reputationTrackSvg(roster = [], board = null, { useTokenArt = false } = {}) {
    const cy0 = 79.6;
    const edgePad = 85 - cy0;
    const cx = edgePad;
    const gap = 5.05;
    if (board) ensureReputationClaims(board, roster);
    const claims = Array.isArray(board?.repClaim) ? board.repClaim : [null, null, null, null, null];
    const byRep = { 0: [], 1: [], 2: [], 3: [], 4: [] };
    (roster || []).forEach((p, i) => {
      if (!p) return;
      const r = Math.min(4, Math.max(0, Math.round(Number(p.reputation) || 0)));
      byRep[r].push({ i, schoolId: p.schoolId || "wilk" });
    });
    const slots = [0, 1, 2, 3, 4].map((n) => {
      const cy = cy0 - n * gap;
      const present = byRep[n];
      let leadSchool = claims[n] || null;
      const leadPlayer = present.find((p) => p.schoolId === leadSchool) || present[0] || null;
      if (leadPlayer) leadSchool = leadPlayer.schoolId;
      const others = leadPlayer ? present.filter((p) => p.i !== leadPlayer.i) : present;
      const tipOf = (pl2) => {
        const nm = roster[pl2.i] && roster[pl2.i].name || `Gracz ${pl2.i + 1}`;
        const sc = SCHOOLS.find((x) => x.id === pl2.schoolId);
        return escapeHtml2(`${nm} \xB7 ${sc ? sc.name : pl2.schoolId} \xB7 reputacja ${n}`);
      };
      const disc = (schoolId, r) => useTokenArt ? `<image class="map-rep-token-art" href="${schoolRepTokenSrc(schoolId)}?v=${MAP_PREP_PAWN_ASSET_V}" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" preserveAspectRatio="xMidYMid meet"/>` : `<circle class="map-rep-pawn-disc" r="${r - 0.05}" fill="${schoolRepFill(schoolId)}" cx="0" cy="0"/>`;
      const tokens = (leadPlayer ? [leadPlayer, ...others] : others).map((pl2, idx) => {
        const ox = idx === 0 ? 0 : 3.9 + (idx - 1) * 3.3;
        const r = idx === 0 ? 1.95 : 1.65;
        return `
        <g class="map-rep-tok${idx === 0 ? " map-rep-lead" : " map-rep-other"}" transform="translate(${cx + ox}, ${cy})" data-player="${pl2.i}" data-card-hint="${tipOf(pl2)}" tabindex="0">
          <circle class="map-rep-tok-hit" r="${r + 0.5}"/>
          ${disc(pl2.schoolId, r)}
          <title>${tipOf(pl2)}</title>
        </g>`;
      }).join("");
      const hasMore = others.length > 0;
      return `
      <g class="map-rep-slot${leadSchool ? " map-rep-slot--claimed" : ""}${hasMore ? " map-rep-slot--has-more" : ""}" data-rep="${n}">
        <circle class="map-rep-hit" cx="${cx}" cy="${cy}" r="3.1"/>
        <circle class="map-rep-ring" cx="${cx}" cy="${cy}" r="2.35"/>
        <text x="${cx}" y="${cy + 0.9}" text-anchor="middle" class="map-rep-num">${n}</text>
        ${tokens}
      </g>`;
    }).join("");
    return `
    <g class="map-rep-track" aria-label="Reputacja graczy 0\u20134">
      ${slots}
    </g>`;
  }
  var _mapPopupCleanup = null;
  function bindMapLocPopup(root2, { timeoutMs = 3e3 } = {}) {
    if (typeof _mapPopupCleanup === "function") {
      _mapPopupCleanup();
      _mapPopupCleanup = null;
    }
    const popup = root2?.querySelector?.("#map-loc-popup");
    if (!popup) return () => {
    };
    let gone = false;
    let outsideTimer = null;
    const hide = () => {
      if (gone) return;
      gone = true;
      popup.classList.add("map-loc-popup--gone");
      window.clearTimeout(timer2);
      if (outsideTimer) window.clearTimeout(outsideTimer);
      document.removeEventListener("pointerdown", onOutside, true);
      if (_mapPopupCleanup === hide) _mapPopupCleanup = null;
    };
    const onOutside = (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (popup.contains(t)) return;
      if (t.closest(".map-node-reach")) return;
      hide();
    };
    const timer2 = window.setTimeout(hide, timeoutMs);
    outsideTimer = window.setTimeout(() => {
      if (!gone) document.addEventListener("pointerdown", onOutside, true);
    }, 0);
    _mapPopupCleanup = hide;
    return hide;
  }
  function mapToolbarHtml() {
    return "";
  }
  function escapeHtml2(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function terrainIcon(id) {
    if (id === "forest") return ICO.forest();
    if (id === "mountain") return ICO.mountain();
    if (id === "water") return ICO.water();
    return "";
  }
  function selectedLocPanel(board, roster) {
    const loc = locById(board.selectedLoc);
    if (!loc) {
      return `<p class="lead">Kliknij lokacj\u0119 na mapie. Potwory ustawiasz numerami w panelu (1 na teren).</p>`;
    }
    const t = TERRAIN[loc.terrain];
    const m = monsterAt(board, loc.id);
    const here = roster.map((p, i) => ({ p, i })).filter(({ p }) => p.locationId === loc.id);
    const hint = actionHintFor(loc);
    const neigh = neighborsOf(loc.id).map((id) => locById(id)).filter(Boolean).map((n) => `${n.name}${typeof n.number === "number" ? ` (${n.number})` : ""}`).join(", ");
    const otherSame = !m && MONSTER_TERRAINS.includes(loc.terrain) ? monsterOccupyingTerrain(board, loc.terrain) : null;
    return `
    <div class="loc-panel">
      <h3>${escapeHtml2(loc.name)}${typeof loc.number === "number" ? ` <span class="loc-num">#${loc.number}</span>` : ""}</h3>
      <p class="lead" style="margin:0">${terrainIcon(loc.terrain)} Teren ruchu: <strong>${t.label}</strong>${loc.school ? ` \xB7 szko\u0142a wied\u017Ami\u0144ska` : ""}</p>
      ${loc.actionKey ? `<div class="loc-action-icon">${actionIconHtml(loc.actionKey, { width: 130, height: 40 })}</div>` : ""}
      ${hint ? `<p class="loc-action"><strong>Znak na planszy:</strong> ${escapeHtml2(hint)}</p>` : ""}
      <p class="note" style="margin:0.4rem 0 0">S\u0105siedzi (\u015Bcie\u017Cki): ${neigh ? escapeHtml2(neigh) : "\u2014"}</p>
      <p class="tip" style="margin:0.5rem 0 0">Po ruchu poradnik poka\u017Ce kroki tej akcji (faza I, opcjonalna).</p>
      ${m ? `<p class="warn" style="margin:0.45rem 0 0">${ICO.monster()} Potw\xF3r tu: poz. <strong>${escapeHtml2(
      String(m.level || "?")
    )}</strong></p>` : otherSame ? `<p class="note" style="margin:0.45rem 0 0">${ICO.monster()} Slot \u201E${escapeHtml2(
      t.label
    )}\u201D zaj\u0119ty przez <strong>${escapeHtml2(otherSame.loc.name)}</strong> (#${otherSame.loc.number}).</p>` : `<p class="note" style="margin:0.45rem 0 0">${ICO.monster()} Brak potwora na tym polu \u2014 ustaw numer w panelu poni\u017Cej.</p>`}
      <p>Wied\u017Amini:
        ${here.length ? here.map(
      ({ p, i }) => `<span class="player-chip">${i + 1}. ${escapeHtml2(p.name)}</span>`
    ).join(" ") : "\u2014"}
      </p>
    </div>
  `;
  }
  function movePromptHtml(board, roster) {
    const mp = board.movePrompt;
    if (!mp) return "";
    const p = roster[mp.playerIdx];
    if (!p) return "";
    return moveCostChooserHtml({
      fromLoc: locById(mp.fromId),
      toLoc: locById(mp.toId),
      playerName: p.name,
      selectedCostId: mp.costId || null
    });
  }
  function playerTrackerHtml(roster, { schoolById: schoolById5, activeIndex, START_RESOURCES: START_RESOURCES2, players, isSolo: isSolo5 }) {
    return roster.map((p, i) => {
      const school = schoolById5(p.schoolId);
      const iconFn = SCHOOL_ICON[p.schoolId] || ICO.specialty;
      const loc = p.locationId ? locById(p.locationId) : null;
      const fat = fatigueForReputation(Math.min(4, (p.reputation || 0) + 1));
      const nextRep = Math.min(4, (p.reputation || 0) + 1);
      const won = (p.reputation || 0) >= 4;
      const afterFat = handAfterFatigue(p.cards || 0, nextRep);
      const draw = phase3DrawHint(p.cards || 0);
      const start = START_RESOURCES2[players]?.[i] || { cards: 5, gold: 3 };
      const guide = nowDoingGuideHtml(p, { isSolo: !!isSolo5 });
      return `
        <article class="tracker-card ${i === activeIndex ? "tracker-active" : ""}" data-track="${i}">
          <header>
            <span class="player-chip">${iconFn()}${escapeHtml2(p.name)} <span>${school.short}</span></span>
            ${i === activeIndex ? `<span class="badge">Teraz gra</span>` : ""}
          </header>

          <div class="tracker-grid">
            <label>Reputacja (0\u20134)
              <div class="rep-row">
                ${[0, 1, 2, 3, 4].map(
        (n) => `<button type="button" class="rep-btn ${(p.reputation || 0) === n ? "active" : ""}" data-rep="${n}" data-idx="${i}">${n}</button>`
      ).join("")}
              </div>
            </label>

            <label>Karty na r\u0119ce
              <div class="num-row num-row--cards">
                <button type="button" class="btn btn-secondary" data-cards-delta="-1" data-idx="${i}">\u2212</button>
                <span class="num-val num-val--cards">${actionCardsHtml(p.cards ?? start.cards, { height: 22 })}</span>
                <button type="button" class="btn btn-secondary" data-cards-delta="1" data-idx="${i}">+</button>
              </div>
            </label>

            <label>Z\u0142oto
              <div class="num-row num-row--gold">
                <button type="button" class="btn btn-secondary" data-gold-delta="-1" data-idx="${i}">\u2212</button>
                <span class="num-val num-val--coins">${goldCoinsHtml(p.gold ?? start.gold, { size: 24 })}</span>
                <button type="button" class="btn btn-secondary" data-gold-delta="1" data-idx="${i}">+</button>
              </div>
            </label>

            <label>Eliksiry (max 4)
              <div class="num-row">
                <button type="button" class="btn btn-secondary" data-elixir-delta="-1" data-idx="${i}">\u2212</button>
                <strong class="num-val">${p.elixirs ?? 0}</strong>
                <button type="button" class="btn btn-secondary" data-elixir-delta="1" data-idx="${i}">+</button>
              </div>
            </label>
          </div>

          <p class="tip"><strong>Lokalizacja:</strong> ${loc ? escapeHtml2(loc.name) : "szko\u0142a startowa (ustawi si\u0119 po wyborze szko\u0142y)"}</p>

          ${(p.quests || []).length ? `<div class="tracker-quests">
                  <p class="step-kicker" style="margin:0.35rem 0 0.25rem">${ICO.quest()} Zadania (${p.quests.length})</p>
                  <ul class="checklist">
                    ${p.quests.map((q) => {
        const ql = q.locationId ? locById(q.locationId) : null;
        return `<li>
                          <strong>${escapeHtml2(q.title || "Zadanie")}</strong>
                          \u2192 ${ql ? escapeHtml2(ql.name) : "?"}
                          ${q.eventCard ? ` \xB7 Event <strong>#${escapeHtml2(String(q.eventCard))}</strong>` : ""}
                          <button type="button" class="btn btn-secondary" data-quest-done="${escapeHtml2(q.id)}" data-idx="${i}">Usu\u0144</button>
                        </li>`;
      }).join("")}
                  </ul>
                </div>` : ""}

          <div class="now-row">
            <span class="step-kicker" style="margin:0">Co robi teraz</span>
            <div class="choice-grid now-actions">
              ${NOW_ACTIONS.map(
        (a) => `
                <button type="button" class="choice ${(p.nowDoing || "czekam") === a.id ? "active" : ""}" data-now="${a.id}" data-idx="${i}">
                  <strong>${a.label}</strong>
                </button>`
      ).join("")}
            </div>
          </div>

          ${guide}

          <details class="tracker-math">
            <summary><strong>Ile kart: traci / zostaje / dobiera</strong></summary>
            <ul class="checklist">
              <li><strong>Teraz na r\u0119ce:</strong> ${p.cards ?? 0} (sufit 7; w fazie III cel doboru = <strong>3</strong>)</li>
              ${won ? `<li><strong>Reputacja 4:</strong> ten wied\u017Amin wygra\u0142 gr\u0119.</li>` : `<li><strong>Przy +1 reputacji (\u2192 ${nextRep}):</strong> ${nextRep >= 4 ? "to wygrana walk\u0105, bez zm\u0119czenia" : `zm\u0119czenie usuwa z gry <strong>${afterFat.lose}</strong> kart(y) \u2192 r\u0119ka orientacyjnie <strong>${afterFat.after}</strong> (je\u015Bli usuwasz z r\u0119ki)`}
                <div>Instrukcja: mo\u017Cesz usuwa\u0107 z r\u0119ki / talii / odrzuconych; potem tasujesz tali\u0119. Zm\u0119czenie: 1, 2, 3 karty, przy 4. reputacji nie ma zm\u0119czenia.</div>
              </li>`}
              <li><strong>Faza III (dob\xF3r do 3):</strong> ${escapeHtml2(draw.note)}
                <div>Po kroku doboru orientacyjnie: ${draw.afterDraw} na r\u0119ce, potem kup 1 z puli.</div>
              </li>
              <li><strong>Start tej pozycji przy stole:</strong> ${actionCardsHtml(start.cards, { height: 20 })} ${goldCoinsHtml(start.gold, { size: 22 })}</li>
            </ul>
            <div class="actions" style="margin-top:0.6rem">
              ${won ? "" : `<button type="button" class="btn btn-primary" data-apply-fatigue data-idx="${i}">
                ${nextRep >= 4 ? "+1 reputacja (4. = wygrana)" : `+1 reputacja i odejmij zm\u0119czenie z r\u0119ki (${fat} kart)`}
              </button>`}
              <button type="button" class="btn btn-secondary" data-apply-draw7 data-idx="${i}">
                Ustaw r\u0119k\u0119 jak po doborze fazy III (3)
              </button>
            </div>
          </details>
        </article>
      `;
    }).join("");
  }

  // js/player-state.js
  var ATTR_KEYS = [
    { id: "attack", label: "Atak" },
    { id: "defense", label: "Obrona" },
    { id: "alchemy", label: "Alchemia" },
    { id: "specialty", label: "Specjalno\u015B\u0107" }
  ];
  var TRAIL_TERRAINS = ["forest", "mountain", "water"];
  function ensureCombatTrack(p) {
    if (!p.attrs || typeof p.attrs !== "object") {
      p.attrs = { attack: 1, defense: 1, alchemy: 1, specialty: 1, level: 1 };
    }
    for (const k of ["attack", "defense", "alchemy", "specialty", "level"]) {
      if (typeof p.attrs[k] !== "number") p.attrs[k] = 1;
      p.attrs[k] = Math.max(1, Math.min(5, p.attrs[k]));
    }
    if (typeof p.shield !== "number") p.shield = p.attrs.defense;
    if (!Array.isArray(p.attrTrophies)) p.attrTrophies = [];
    if (!Array.isArray(p.schoolTrophies)) p.schoolTrophies = [];
    if (!Array.isArray(p.quests)) p.quests = [];
    if (!p.trails || typeof p.trails !== "object") {
      p.trails = { forest: null, mountain: null, water: null };
    }
    for (const t of TRAIL_TERRAINS) {
      if (p.trails[t] === void 0) p.trails[t] = null;
      const slot = p.trails[t];
      if (slot && slot.kind === "quest") {
        const loc = slot.locId ? locById(slot.locId) : null;
        const label = TERRAIN[t]?.label || t;
        const already = p.quests.some(
          (q) => q.locationId === slot.locId && String(q.title || "").includes("tropienia")
        );
        if (slot.locId && !already) {
          p.quests.push({
            id: `q-trail-${t}-${slot.locId}`,
            title: `Zadanie tropienia (${label})`,
            locationId: slot.locId,
            eventCard: "",
            note: loc ? `Wejd\u017A na ${loc.name}: zbierz z\u0142oto z \u017Cetonu i odwr\xF3\u0107 \u2192 \u017Ceton tropu.` : "Wejd\u017A na nazw\u0119 z \u017Cetonu: zbierz z\u0142oto i odwr\xF3\u0107 \u2192 \u017Ceton tropu."
          });
        }
        p.trails[t] = null;
      }
    }
    if (typeof p.resourcesApplied !== "boolean") p.resourcesApplied = false;
    return p;
  }
  function applyStartResources(roster, players, { force = false } = {}) {
    const n = players;
    (roster || []).forEach((p, i) => {
      ensureCombatTrack(p);
      const start = START_RESOURCES[n]?.[i] || { cards: 5, gold: 3 };
      if (force || !p.resourcesApplied) {
        p.cards = start.cards;
        p.gold = start.gold;
        p.resourcesApplied = true;
      }
    });
  }
  function startResourcesFor(players, index) {
    return START_RESOURCES[players]?.[index] || { cards: 5, gold: 3 };
  }
  function meditationStatus(player, { isSolo: isSolo5 = false } = {}) {
    ensureCombatTrack(player);
    const readyAttrs = ATTR_KEYS.filter((a) => (player.attrs[a.id] || 1) >= 5).map((a) => a.id);
    const owned = new Set(player.attrTrophies || []);
    const available = readyAttrs.filter((id) => !owned.has(id));
    const can = available.length > 0;
    return {
      can,
      readyAttrs,
      available,
      owned: [...owned],
      reason: can ? `Mo\u017Cesz medytowa\u0107: ${available.map((id) => ATTR_KEYS.find((a) => a.id === id)?.label || id).join(", ")} na V. Sprawd\u017A jeszcze, czy trofeum tego atrybutu nadal le\u017Cy na stole.` : readyAttrs.length ? `Medytacja zablokowana: masz V w atrybucie (${readyAttrs.map((id) => ATTR_KEYS.find((a) => a.id === id)?.label || id).join(", ")}), ale trofeum tego atrybutu ju\u017C masz.` : "\u017Baden atrybut nie jest na V",
      soloNote: isSolo5 ? "Solo: we\u017A odkryte trofeum atrybutu z przygotowania, zanim pokonasz 3. potwora." : "Multi: trofeum ze stosu atrybut\xF3w. Przy 3 reputacjach medytacja nie daje reputacji ani zm\u0119czenia i nie ko\u0144czy gry."
    };
  }
  function phase2FightOptions(player, { board, roster = [], isSolo: isSolo5 = false } = {}) {
    const locId = player?.locationId || null;
    const m = locId ? board?.monsters?.[locId] : null;
    const canMonster = Boolean(locId && m && m.count > 0);
    const sameField = (roster || []).filter(
      (r) => r && r !== player && r.locationId && locId && r.locationId === locId
    );
    const pokered = new Set(player?.pokerWithTurn || []);
    const closedTavern = Boolean(locId && board?.closedTaverns?.[locId]);
    const others = sameField.filter((r) => !pokered.has((roster || []).indexOf(r)));
    const pokeredNames = sameField.filter((r) => pokered.has((roster || []).indexOf(r))).map((r) => r.name);
    const onSchool = Boolean(locId && isSchoolLocationId(locId));
    const canWitcher = !isSolo5 && others.length > 0 && !onSchool && !closedTavern;
    let witcherReason = "";
    if (!isSolo5 && sameField.length > 0) {
      if (onSchool) witcherReason = "Nie na szkole wied\u017Amin\xF3w";
      else if (closedTavern) witcherReason = "Zamkni\u0119ta karczma na tym polu";
      else if (others.length === 0 && pokeredNames.length) witcherReason = `Gra\u0142e\u015B z nim w pokera w tej turze (${pokeredNames.join(", ")})`;
    } else if (!isSolo5) witcherReason = "Brak wied\u017Amina na polu";
    const can = canMonster || canWitcher;
    let reason;
    if (!locId) {
      reason = "Walka zablokowana: brak lokacji (wybierz szko\u0142\u0119 w Graczach).";
    } else if (canMonster && canWitcher) {
      reason = `Mo\u017Cesz walczy\u0107 z potworem albo z: ${others.map((o) => o.name).join(", ")}.`;
    } else if (witcherReason && !canMonster && sameField.length > 0) {
      reason = `Z wied\u017Aminem nie walczysz: ${witcherReason.charAt(0).toLowerCase()}${witcherReason.slice(1)}.`;
    } else if (onSchool && others.length > 0 && !canMonster) {
      reason = "Na szkole wied\u017Amin\xF3w nie walczysz z wied\u017Aminem.";
    } else if (canMonster) {
      reason = "Na Twoim polu stoi potw\xF3r \u2014 walka opcjonalna (mo\u017Cesz te\u017C medytowa\u0107 / eksplorowa\u0107).";
    } else if (canWitcher) {
      reason = `Brak potwora na polu. Mo\u017Cesz walczy\u0107 z: ${others.map((o) => o.name).join(", ")}.`;
    } else {
      reason = "Walka zablokowana: na tym polu nie ma potwora (oznacz go na mapie, je\u015Bli stoi na stole).";
    }
    return {
      can,
      canMonster,
      canWitcher,
      others,
      onSchool,
      witcherReason,
      closedTavern,
      monster: canMonster ? m : null,
      reason
    };
  }
  var TRAIL_ICON = {
    forest: () => ICO.forest(),
    mountain: () => ICO.mountain(),
    water: () => ICO.water()
  };
  function trailsHtml(player, { editable = false, board = null } = {}) {
    ensureCombatTrack(player);
    const monsters = monstersForTrails(board);
    if (!editable) {
      const rows = TRAIL_TERRAINS.map((t) => {
        const slot = player.trails[t];
        const label = TERRAIN[t]?.label || t;
        const loc = slot?.locId ? locById(slot.locId) : null;
        const status = slot?.kind === "trail" ? `trop${loc ? ` \xB7 ${loc.name}` : ""}` : "brak";
        return `<li>${TRAIL_ICON[t]?.() || ""} <strong>${label}:</strong> ${status}</li>`;
      }).join("");
      return `
      <div class="guide-box">
        <p class="step-kicker" style="margin:0">${ICO.monster()} \u017Betony tropu</p>
        <ul class="checklist">${rows}</ul>
      </div>`;
    }
    const buttons = TRAIL_TERRAINS.map((t) => {
      const label = TERRAIN[t]?.label || t;
      const opts = monsters[t] || [];
      const slot = player.trails[t];
      const primary = opts[0] || null;
      if (!primary?.loc) {
        return `
        <button type="button" class="trail-token-btn is-empty" disabled data-trail-terrain="${t}" title="Brak potwora na tym terenie">
          <span class="trail-token-ico">${TRAIL_ICON[t]?.() || ""}</span>
          <strong>${escapeHtmlLite(label)}</strong>
          <span class="trail-token-meta">niedost\u0119pne</span>
          <span class="trail-token-status">ustaw potwora w panelu</span>
        </button>`;
      }
      const loc = primary.loc;
      const hasTrop = slot?.kind === "trail";
      const nextKind = hasTrop ? "clear" : "trail";
      const statusTxt = hasTrop ? "trop \xB7 klik \u2192 wyczy\u015B\u0107" : "klik \u2192 we\u017A trop";
      const meta = primary.level != null && primary.level !== "" ? `poz. ${escapeHtmlLite(String(primary.level))}` : escapeHtmlLite(label);
      return `
      <button type="button" class="trail-token-btn ${hasTrop ? "active is-trail" : ""}" data-trail-monster="${t}" data-loc="${escapeHtmlLite(
        loc.id
      )}" data-kind="${nextKind}" title="${escapeHtmlLite(label)}">
        <span class="trail-token-ico">${TRAIL_ICON[t]?.() || ""}</span>
        <strong>${escapeHtmlLite(loc.name || label)}</strong>
        <span class="trail-token-meta">${meta}</span>
        <span class="trail-token-status">${statusTxt}</span>
      </button>`;
    }).join("");
    return `
    <div class="guide-box trail-tokens-box">
      <p class="step-kicker" style="margin:0">${ICO.monster()} \u017Betony tropu</p>
      <p class="lead" style="margin:0.3rem 0 0">Przy <strong>akcji tropienia</strong> wybierasz <strong>1</strong> teren potwora ze sto\u0142u. Klik = masz trop (zaczynasz walk\u0119). Doj\u015Bcie z \u017Cetonu zapisuj jako zadanie u g\xF3ry.</p>
      <div class="trail-token-grid" role="group" aria-label="\u017Betony tropu">${buttons}</div>
    </div>`;
  }
  function attrsAdjustHtml(player) {
    ensureCombatTrack(player);
    const a = player.attrs;
    return `
    <div class="guide-box resource-adjust">
      <p class="step-kicker" style="margin:0">Planszetka \u2014 atrybuty</p>
      <p class="lead" style="margin:0.3rem 0 0">Poziom <strong>${a.level}</strong> \xB7 tarcza <strong>${player.shield ?? a.defense}</strong> (max = obrona)</p>
      <div class="tracker-grid" style="margin-top:0.65rem">
        ${ATTR_KEYS.map(
      (k) => `
          <label>${k.label}
            <div class="num-row">
              <button type="button" class="btn btn-secondary" data-attr="${k.id}" data-delta="-1">\u2212</button>
              <strong class="num-val">${a[k.id]}</strong>
              <button type="button" class="btn btn-secondary" data-attr="${k.id}" data-delta="1">+</button>
            </div>
          </label>`
    ).join("")}
        <label>Poziom
          <div class="num-row">
            <button type="button" class="btn btn-secondary" data-attr="level" data-delta="-1">\u2212</button>
            <strong class="num-val">${a.level}</strong>
            <button type="button" class="btn btn-secondary" data-attr="level" data-delta="1">+</button>
          </div>
        </label>
        <label>Tarcza
          <div class="num-row">
            <button type="button" class="btn btn-secondary" data-shield-delta="-1">\u2212</button>
            <strong class="num-val">${player.shield ?? a.defense}</strong>
            <button type="button" class="btn btn-secondary" data-shield-delta="1">+</button>
          </div>
        </label>
      </div>
    </div>`;
  }
  function hasTrailForMonster(player, monsterLoc) {
    ensureCombatTrack(player);
    if (!monsterLoc) return false;
    const terrain = monsterLoc.terrain;
    const slot = player.trails?.[terrain];
    return Boolean(slot && slot.kind === "trail");
  }
  function monstersForTrails(board) {
    const byTerrain = { forest: [], mountain: [], water: [] };
    for (const [locId, m] of Object.entries(board?.monsters || {})) {
      if (!m || !(m.count > 0)) continue;
      const loc = locById(locId);
      if (!loc || !byTerrain[loc.terrain]) continue;
      byTerrain[loc.terrain].push({
        locId,
        loc,
        count: m.count,
        level: m.level || null,
        label: m.label || null
      });
    }
    return byTerrain;
  }
  function levelUpStatus(player) {
    ensureCombatTrack(player);
    const level = player.attrs.level || 1;
    const attrs = ATTR_KEYS.map((a) => ({
      id: a.id,
      label: a.label,
      value: player.attrs[a.id] || 1
    }));
    const allAbove = attrs.every((a) => a.value > level);
    const can = allAbove && level < 5;
    return {
      level,
      attrs,
      can,
      reason: can ? `Wszystkie atrybuty > poziom ${level} \u2192 podnie\u015B poziom wied\u017Amina do ${level + 1}.` : level >= 5 ? "Poziom ju\u017C na maksimum (5)." : `Awans zablokowany: potrzebujesz wszystkich atrybut\xF3w > ${level} (teraz: ${attrs.map((a) => `${a.label} ${a.value}`).join(", ")}).`
    };
  }
  function trainDone(p) {
    return !!(p.locationId && p.done?.trainAt?.[p.locationId]);
  }
  function markTrain(p) {
    if (!p.locationId) return;
    p.done = { ...p.done || {}, trainAt: { ...p.done?.trainAt || {}, [p.locationId]: true } };
  }
  function unmarkTrain(p) {
    if (!p.done?.trainAt) return;
    const t = { ...p.done.trainAt };
    delete t[p.locationId];
    p.done = { ...p.done, trainAt: t };
  }
  function autoLevelUp(player) {
    const from = player.attrs.level || 1;
    let draw = 0;
    while (levelUpStatus(player).can) {
      player.attrs.level = (player.attrs.level || 1) + 1;
      draw += player.attrs.level >= 4 ? 2 : 1;
    }
    const to = player.attrs.level || 1;
    return to > from ? { from, to, draw } : null;
  }
  function fieldChangePrompt(player, loc) {
    ensureCombatTrack(player);
    const level = player.attrs.level || 1;
    const actions = [];
    const key = loc?.actionKey;
    const freeAttr = (attrId, label) => {
      const cur = player.attrs[attrId] || 1;
      const ok = cur <= level && cur < 5;
      actions.push({
        id: `attr:${attrId}`,
        kind: "attr",
        attrId,
        label: `+1 ${label}`,
        detail: ok ? `${label} ${cur} \u2264 poziom ${level} \u2192 mo\u017Cesz podnie\u015B\u0107 do ${cur + 1}.` : cur >= 5 ? `${label} ju\u017C na V.` : `${label} ${cur} > poziom ${level} \u2014 ten darmowy trening nie dzia\u0142a.`,
        enabled: ok,
        defaultOn: ok
      });
    };
    if (key === "schoolTrain") {
      for (const a of ATTR_KEYS) {
        const cur = player.attrs[a.id] || 1;
        const target = cur + 1;
        const cost = target;
        const ok = cur < 5 && (player.gold || 0) >= cost;
        actions.push({
          id: `school:${a.id}`,
          kind: "school",
          attrId: a.id,
          goldCost: cost,
          label: `Szko\u0142a: +1 ${a.label} (\u2212${cost} z\u0142)`,
          detail: ok ? `Zap\u0142a\u0107 ${cost} z\u0142 (poziom docelowy) \u2192 ${a.label} ${cur}\u2192${target}.` : cur >= 5 ? `${a.label} ju\u017C na V.` : `Za ma\u0142o z\u0142ota (${player.gold || 0}/${cost}) albo atrybut max.`,
          enabled: ok,
          defaultOn: false
        });
      }
    } else if (key === "defenseLevel") freeAttr("defense", "Obrona");
    else if (key === "attackLevel") freeAttr("attack", "Atak");
    else if (key === "specialtyLevel") freeAttr("specialty", "Specjalno\u015B\u0107");
    else if (key === "alchemyLevel") {
      const ok = (player.elixirs || 0) < 4;
      actions.push({
        id: "elixir:1",
        kind: "elixir",
        label: "+1 eliksir",
        detail: ok ? `Alchemia \u2264 poziom? Sprawd\u017A na planszy. Eliksiry: ${player.elixirs || 0}/4.` : "Masz ju\u017C 4 eliksiry (limit).",
        enabled: ok && (player.attrs.alchemy || 1) <= level,
        defaultOn: ok && (player.attrs.alchemy || 1) <= level
      });
    } else if (key === "gainElixir" || key === "cintraElixir") {
      const ok = (player.elixirs || 0) < 4;
      actions.push({
        id: "elixir:1",
        kind: "elixir",
        label: "+1 eliksir",
        detail: ok ? `Eliksiry: ${player.elixirs || 0}/4.` : "Limit 4 eliksiry.",
        enabled: ok,
        defaultOn: ok
      });
    }
    if (trainDone(player)) {
      for (const a of actions) {
        if (a.kind === "attr" || a.kind === "school") {
          a.enabled = false;
          a.defaultOn = false;
          a.detail = "Akcj\u0119 tego obszaru ju\u017C wykona\u0142e\u015B w tej turze (raz na tur\u0119).";
        }
      }
    }
    const lvl = levelUpStatus(player);
    actions.push({
      id: "level:up",
      kind: "level",
      label: lvl.can ? `+1 poziom wied\u017Amina (${lvl.level}\u2192${lvl.level + 1})` : "Awans poziomu",
      detail: lvl.reason,
      enabled: lvl.can,
      defaultOn: lvl.can
    });
    return {
      loc,
      level,
      attrs: { ...player.attrs },
      gold: player.gold || 0,
      elixirs: player.elixirs || 0,
      actions,
      hint: actionHintFor(loc) || ""
    };
  }
  function applyFieldChange(player, actionId) {
    ensureCombatTrack(player);
    if (!actionId) return { ok: false, reason: "Brak akcji." };
    if (actionId === "level:up") {
      const st = levelUpStatus(player);
      if (!st.can) return { ok: false, reason: st.reason };
      player.attrs.level += 1;
      return { ok: true, level: { from: player.attrs.level - 1, to: player.attrs.level, draw: player.attrs.level >= 4 ? 2 : 1 } };
    }
    if (actionId === "gold:1") {
      player.gold = (player.gold || 0) + 1;
      return { ok: true };
    }
    if (actionId === "elixir:1") {
      if ((player.elixirs || 0) >= 4) return { ok: false, reason: "Limit 4 eliksiry." };
      player.elixirs = (player.elixirs || 0) + 1;
      return { ok: true };
    }
    if (actionId.startsWith("attr:")) {
      const attrId = actionId.slice(5);
      const cur = player.attrs[attrId] || 1;
      if (cur >= 5) return { ok: false, reason: "Atrybut max." };
      if (cur > (player.attrs.level || 1)) return { ok: false, reason: "Atrybut > poziom \u2014 darmowy trening nie dzia\u0142a." };
      player.attrs[attrId] = cur + 1;
      if (attrId === "defense") player.shield = Math.max(player.shield || 0, player.attrs.defense);
      return { ok: true, level: autoLevelUp(player) };
    }
    if (actionId.startsWith("school:")) {
      const attrId = actionId.slice(7);
      const cur = player.attrs[attrId] || 1;
      if (cur >= 5) return { ok: false, reason: "Atrybut max." };
      const cost = cur + 1;
      if ((player.gold || 0) < cost) return { ok: false, reason: `Brak z\u0142ota (${player.gold || 0}/${cost}).` };
      player.gold -= cost;
      player.attrs[attrId] = cur + 1;
      if (attrId === "defense") player.shield = Math.max(player.shield || 0, player.attrs.defense);
      if (attrId === "alchemy" && (player.elixirs || 0) < 4) {
        player.elixirs = (player.elixirs || 0) + 1;
      }
      return { ok: true, level: autoLevelUp(player) };
    }
    return { ok: false, reason: "Nieznana akcja." };
  }
  var COIN_IMG = `<img class="fm-coin" src="./img/gold/coin-gold.png" alt="" />`;
  var FIELD_ROW_ICON = {
    attr: (act) => ({ attack: ICO.attrAttackPng, defense: ICO.attrDefensePng, alchemy: ICO.attrAlchemyPng, specialty: ICO.attrSpecialtyPng })[act.attrId]?.() || "",
    school: (act) => ({ attack: ICO.attrAttackPng, defense: ICO.attrDefensePng, alchemy: ICO.attrAlchemyPng, specialty: ICO.attrSpecialtyPng })[act.attrId]?.() || "",
    elixir: () => ICO.elixir(),
    gold: () => COIN_IMG,
    level: () => ICO.trophy()
  };
  function fieldChangeModalHtml(player, loc) {
    const prompt = fieldChangePrompt(player, loc);
    const a = prompt.attrs;
    const stat = (ico, val, tip) => `<span class="fm-stat" data-card-hint="${escapeHtmlLite(tip)}" title="${escapeHtmlLite(tip)}"><span class="fm-stat__ico">${ico}</span><b>${val}</b></span>`;
    const lvl = prompt.actions.find((x) => x.kind === "level");
    const rows = prompt.actions.filter((x) => x.kind !== "level");
    const row = (act) => `
    <label class="fm-row ${act.enabled ? "" : "is-disabled"}" data-card-hint="${escapeHtmlLite(act.detail)}">
      <input type="checkbox" data-field-action="${escapeHtmlLite(act.id)}" ${act.enabled && act.defaultOn ? "checked" : ""} ${act.enabled ? "" : "disabled"} />
      <span class="fm-ico">${(FIELD_ROW_ICON[act.kind] || (() => ""))(act)}</span>
      <span class="fm-txt"><strong>${escapeHtmlLite(act.label)}</strong><small>${escapeHtmlLite(act.enabled ? "Dotknij, by zaznaczy\u0107" : act.detail)}</small></span>
      <span class="fm-tick" aria-hidden="true">\u2713</span>
    </label>`;
    return `
    <div class="field-modal" id="field-change-modal" role="dialog" aria-modal="true" aria-labelledby="field-modal-title">
      <div class="field-modal-card fm-card">
        <header class="fm-head">
          <div><p class="fm-kicker">Po wej\u015Bciu na pole</p>
          <h2 id="field-modal-title">${escapeHtmlLite(loc?.name || "?")}${typeof loc?.number === "number" ? ` <small>#${loc.number}</small>` : ""}</h2></div>
          <div class="fm-stats">
            ${stat(`<i>Poz.</i>`, prompt.level, "Poziom wied\u017Amina")}
            ${stat(ICO.attrAttackPng(), a.attack, "Atak")}
            ${stat(ICO.attrDefensePng(), a.defense, "Obrona")}
            ${stat(ICO.attrAlchemyPng(), a.alchemy, "Alchemia")}
            ${stat(ICO.attrSpecialtyPng(), a.specialty, "Specjalno\u015B\u0107")}
            ${stat(COIN_IMG, prompt.gold, "Z\u0142oto")}
            ${stat(ICO.elixir(), prompt.elixirs, "Eliksiry (max 4)")}
          </div>
        </header>
        ${loc?.actionKey ? `<div class="fm-sign"><span class="fm-sign__tab">${actionIconHtml(loc.actionKey)}</span><span>${escapeHtmlLite(prompt.hint || "Brak znaku \u2014 nic tu nie zmieniasz.")}</span></div>` : ""}
        <div class="fm-rows">${rows.length ? rows.map(row).join("") : `<p class="fm-empty">Na tym polu nic nie zmieniasz na planszetce.</p>`}</div>
        ${lvl ? `<div class="fm-level ${lvl.enabled ? "is-ready" : ""}" data-card-hint="Poziom ro\u015Bnie, gdy wszystkie atrybuty s\u0105 wy\u017Csze ni\u017C aktualny poziom wied\u017Amina.">
          ${row(lvl)}
        </div>` : ""}
        <div class="actions"><button type="button" class="btn btn-primary" id="field-modal-confirm">Potwierd\u017A i dalej</button></div>
      </div>
    </div>
  `;
  }
  function escapeHtmlLite(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // js/views/splash-home.js
  var appEl;
  var applySchoolStarts;
  var applyUiScale;
  var continueAdventure;
  var continueSummaryParts;
  var ensureRoster;
  var escapeAttr;
  var escapeHtml3;
  var go;
  var goBack;
  var hasContinueSave;
  var isSolo;
  var loadUiScale;
  var render;
  var saveState;
  var schoolArtSrc;
  var setPlayers;
  var shell;
  var splashSchoolMedallionsHtml;
  var startNewAdventure;
  var state;
  function registerViewContext(ctx2) {
    ({ appEl, applySchoolStarts, applyUiScale, continueAdventure, continueSummaryParts, ensureRoster, escapeAttr, escapeHtml: escapeHtml3, go, goBack, hasContinueSave, isSolo, loadUiScale, render, saveState, schoolArtSrc, setPlayers, shell, splashSchoolMedallionsHtml, startNewAdventure, state } = ctx2);
  }
  function renderSplash() {
    const canContinue = hasContinueSave();
    const summary = continueSummaryParts();
    const scale = loadUiScale();
    appEl.innerHTML = `
    <div class="splash-screen splash-dark">
      <section class="turn-hud start-hud start-hud--splash" aria-label="Ekran tytu\u0142owy">
        <div class="th-bar">
          <div class="th-who"><strong>Pomocnik przy stole</strong></div>
          <div class="ui-scale" role="group" aria-label="Rozmiar tekstu" style="margin-left:auto">
            ${[
      ["sm", "A\u2212", "Mniejszy"],
      ["md", "A", "Domy\u015Blny"],
      ["lg", "A+", "Wi\u0119kszy"]
    ].map(
      ([id, label, title]) => `<button type="button" class="btn btn-ghost ${scale === id ? "nav-active" : ""}" data-ui-scale="${id}" title="${title}">${label}</button>`
    ).join("")}
          </div>
        </div>
        <div class="th-body sh-center">
          <h1 class="sh-brand">Wied\u017Amin<span>Stary \u015Awiat</span></h1>
          <ul class="sh-schools">
            ${[...SCHOOLS, { id: "mantikora", short: "Mantikora" }].map(
      (sc) => `<li><img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" /><span>${escapeHtml3(sc.short)}</span></li>`
    ).join("")}
          </ul>
          <div class="sh-paths">
            <button type="button" class="choice tile sh-path" id="new-adventure">
              <small>Nowa \u015Bcie\u017Cka</small>
              <strong>Rozpocznij now\u0105 przygod\u0119</strong>
            </button>
            <button type="button" class="choice tile sh-path" id="continue-adventure" ${canContinue ? "" : "disabled"}>
              <small>Zapisana historia</small>
              <strong>Kontynuuj histori\u0119</strong>
              ${summary ? `<span class="sh-path-meta"><b>${escapeHtml3(summary.who)}</b> ${escapeHtml3(summary.bits)}</span>` : ""}
            </button>
          </div>
        </div>
      </section>
    </div>
  `;
    appEl.querySelectorAll("[data-ui-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyUiScale(btn.getAttribute("data-ui-scale"));
        render();
      });
    });
    appEl.querySelector("#new-adventure").addEventListener("click", () => startNewAdventure());
    appEl.querySelector("#continue-adventure")?.addEventListener("click", () => continueAdventure());
  }
  function renderHome() {
    const options = [
      { n: 1, title: "Solo" },
      { n: 2, title: "Duet" },
      { n: 3, title: "Tr\xF3jka" },
      { n: 4, title: "Czw\xF3rka" },
      { n: 5, title: "Pi\u0105tka" }
    ];
    shell(`
    <section class="turn-hud start-hud">
      <div class="th-bar"><div class="th-who"><strong>Prowadz\u0119 Ci\u0119 przez przygotowanie i tur\u0119</strong></div></div>
      <h1 class="th-title" id="player-count-label">Ile os\xF3b gra?</h1>
      <div class="th-body sh-center">
        <div class="sh-count" role="radiogroup" aria-labelledby="player-count-label">
          ${options.map(
      (o) => `
            <button type="button" role="radio" class="choice tile sh-count-opt ${state.players === o.n ? "is-selected active" : ""}" data-players="${o.n}" aria-checked="${state.players === o.n ? "true" : "false"}">
              <span class="sh-count-num">${o.n}</span>
              <span class="sh-count-pawns">${SCHOOLS.slice(0, o.n).map((sc) => `<img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" />`).join("")}</span>
              <strong class="tile-title">${o.title}</strong>
            </button>`
    ).join("")}
        </div>
      </div>
      <div class="th-actions"><button type="button" class="btn btn-primary th-go" id="to-roster">Dalej</button></div>
    </section>
  `);
    const opts = [...appEl.querySelectorAll("[data-players]")];
    const selectPlayers = (n) => {
      setPlayers(n, { rerender: false });
      opts.forEach((el) => {
        const on = Number(el.dataset.players) === n;
        el.classList.toggle("is-selected", on);
        el.classList.toggle("active", on);
        el.setAttribute("aria-checked", on ? "true" : "false");
      });
    };
    opts.forEach((btn) => {
      btn.addEventListener("click", () => selectPlayers(Number(btn.dataset.players)));
    });
    appEl.querySelector("#to-roster").addEventListener("click", () => {
      go("roster");
    });
  }
  function renderRoster() {
    ensureRoster();
    shell(`
    <section class="turn-hud start-hud roster-screen">
      <div class="th-bar">
        <div class="th-who"><strong>Imiona i szko\u0142y</strong></div>
        <button type="button" class="btn btn-secondary btn-roster-dice" id="roll-schools" style="margin-left:auto" title="Wylosuj szko\u0142y dla wszystkich" aria-label="Wylosuj szko\u0142y">${ICO.dice()} Losuj szko\u0142y</button>
      </div>
      <div class="th-body">
        <div class="roster-grid sh-roster" id="roster-forms" data-count="${state.players}" style="--roster-cols:${state.players}">
          ${state.roster.map((p, i) => {
      const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
      const sid = p.schoolId || SCHOOLS[0].id;
      return `
              <div class="roster-card sh-card" data-idx="${i}">
                <div class="sh-card-top">
                  <span class="sh-big-medal" data-medal><img src="${schoolArtSrc(sid)}" alt="" decoding="async" /></span>
                  <div class="sh-card-id">
                    <span class="sh-card-num">Gracz ${i + 1}</span>
                    <input type="text" data-field="name" value="${escapeAttr(p.name)}" maxlength="24" placeholder="${fallback}" aria-label="Imi\u0119 gracza ${i + 1}" />
                    <strong class="roster-card-label" hidden>${escapeHtml3((p.name || "").trim() || fallback)}</strong>
                  </div>
                </div>
                <div class="sh-pick" role="radiogroup" aria-label="Szko\u0142a gracza ${i + 1}">
                  ${SCHOOLS.map(
        (sc) => `<button type="button" class="sh-pick-btn ${sid === sc.id ? "is-on" : ""}" data-pick-school="${sc.id}" role="radio" aria-checked="${sid === sc.id}" title="${escapeAttr(sc.name)}"><img src="${schoolArtSrc(sc.id)}" alt="" decoding="async" /><span>${escapeHtml3(sc.short)}</span></button>`
      ).join("")}
                </div>
                <p class="roster-start school-start-hint sh-start">Start: <strong>${escapeHtml3(
        locById(schoolStartId(sid))?.name || "\u2014"
      )}</strong></p>
              </div>`;
    }).join("")}
        </div>
      </div>
      <div class="th-actions">
        <button type="button" class="btn btn-secondary" id="back-home">Wstecz</button>
        <button type="button" class="btn btn-primary" id="to-order">Dalej</button>
      </div>
    </section>
  `);
    function paintRosterCard(card, p, i) {
      const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
      const name = (p.name || "").trim() || fallback;
      const schoolId = p.schoolId || SCHOOLS[0].id;
      const label = card.querySelector(".roster-card-label");
      if (label) label.textContent = name;
      const nameInput = card.querySelector('[data-field="name"]');
      if (nameInput && document.activeElement !== nameInput) nameInput.value = p.name || "";
      card.querySelectorAll("[data-pick-school]").forEach((btn) => {
        const on = btn.dataset.pickSchool === schoolId;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-checked", String(on));
      });
      const hintStrong = card.querySelector(".school-start-hint strong");
      if (hintStrong) hintStrong.textContent = locById(schoolStartId(schoolId))?.name || "\u2014";
      const img2 = card.querySelector("[data-medal] img");
      if (img2) img2.src = schoolArtSrc(schoolId);
    }
    function assignSchool(player, schoolId) {
      const prevId = player.schoolId;
      player.schoolId = schoolId;
      if (!player.locationId || prevId !== schoolId) {
        placeAtSchool(player, { force: true });
      }
      player._prevSchoolId = schoolId;
    }
    function rollSchoolsForAll() {
      const ids = SCHOOLS.map((s) => s.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = ids[i];
        ids[i] = ids[j];
        ids[j] = tmp;
      }
      state.roster.forEach((p, i) => assignSchool(p, ids[i % ids.length]));
      applySchoolStarts();
      appEl.querySelectorAll(".roster-card").forEach((card) => {
        const idx = Number(card.dataset.idx);
        paintRosterCard(card, state.roster[idx], idx);
      });
      const btn = appEl.querySelector("#roll-schools");
      if (btn) {
        btn.classList.remove("is-rolling");
        void btn.offsetWidth;
        btn.classList.add("is-rolling");
      }
      saveState();
    }
    function syncNamesFromDom() {
      appEl.querySelectorAll(".roster-card").forEach((card) => {
        const i = Number(card.dataset.idx);
        const fallback = state.players === 1 ? "Ty" : `Gracz ${i + 1}`;
        const typed = card.querySelector('[data-field="name"]').value.replace(/[<>]/g, "").trim();
        const prev = state.roster[i] || {};
        const start = START_RESOURCES[state.players]?.[i] || { cards: 5, gold: 3 };
        const next2 = ensurePlayerTrack(
          { ...prev, name: typed || fallback },
          start.cards,
          start.gold
        );
        ensureCombatTrack(next2);
        state.roster[i] = next2;
        const label = card.querySelector(".roster-card-label");
        if (label) label.textContent = next2.name;
      });
      saveState();
    }
    function onSchoolPick(i, schoolId) {
      const player = state.roster[i];
      if (!player || player.schoolId === schoolId) return;
      if (!isSolo()) {
        const other = state.roster.findIndex((p, j) => j !== i && p.schoolId === schoolId);
        if (other >= 0) {
          const previous = player.schoolId;
          assignSchool(player, schoolId);
          assignSchool(state.roster[other], previous);
        } else {
          assignSchool(player, schoolId);
        }
      } else {
        assignSchool(player, schoolId);
      }
      applySchoolStarts();
      appEl.querySelectorAll(".roster-card").forEach((card) => {
        const idx = Number(card.dataset.idx);
        paintRosterCard(card, state.roster[idx], idx);
      });
      saveState();
    }
    appEl.querySelectorAll('.roster-card [data-field="name"]').forEach((el) => {
      el.addEventListener("input", syncNamesFromDom);
      el.addEventListener("change", syncNamesFromDom);
    });
    appEl.querySelectorAll(".roster-card [data-pick-school]").forEach((el) => {
      el.addEventListener("click", () => {
        const card = el.closest(".roster-card");
        onSchoolPick(Number(card.dataset.idx), el.dataset.pickSchool);
      });
    });
    appEl.querySelector("#roll-schools")?.addEventListener("click", () => rollSchoolsForAll());
    appEl.querySelector("#back-home").addEventListener("click", () => {
      goBack("home");
    });
    appEl.querySelector("#to-order").addEventListener("click", () => {
      syncNamesFromDom();
      applySchoolStarts();
      state.playerBoardIndex = 0;
      if (isSolo()) {
        go("playerboard");
      } else {
        state.orderDice = [];
        go("order");
      }
    });
  }

  // js/quests.js
  function escapeHtml4(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ensureQuests(player) {
    if (!player) return;
    if (!Array.isArray(player.quests)) player.quests = [];
    return player.quests;
  }
  function newQuestId() {
    return `q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }
  function exploreDeckChooserHtml({ selected = null } = {}) {
    return `
    <div class="explore-chooser">
      <h2 class="explore-chooser-title">Co eksplorujesz?</h2>
      <p class="lead" style="margin:0">Kliknij kart\u0119: <strong>dzikie ost\u0119py</strong> albo <strong>miasto</strong>.</p>
      <div class="explore-card-grid" role="group" aria-label="Talia eksploracji">
        <div class="explore-card-slot">
          <button type="button" class="explore-card ${selected === "wilds" ? "active" : ""}" data-explore-deck="wilds" aria-label="Dzikie ost\u0119py" aria-pressed="${selected === "wilds" ? "true" : "false"}">
            <img src="./img/explore/wilds.webp" alt="" width="180" height="272" decoding="async" draggable="false" />
            <span class="explore-card-label"><strong>Dzikie ost\u0119py</strong></span>
          </button>
        </div>
        <div class="explore-card-slot">
          <button type="button" class="explore-card ${selected === "city" ? "active" : ""}" data-explore-deck="city" aria-label="Miasto" aria-pressed="${selected === "city" ? "true" : "false"}">
            <img src="./img/explore/city.webp" alt="" width="180" height="272" decoding="async" draggable="false" />
            <span class="explore-card-label"><strong>Miasto</strong></span>
          </button>
        </div>
      </div>
    </div>
  `;
  }
  var QTERR = ["forest", "mountain", "water"];
  var QTERR_LABEL = { forest: "Las", mountain: "G\xF3ry", water: "Woda" };
  var plw = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    return n === 1 ? one : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? few : many;
  };
  function exploreResolveHtml({ deck, isSolo: isSolo5, player, mode = null, terrain = null }) {
    const deckLabel = deck === "wilds" ? "dzikie ost\u0119py" : "miasto";
    const who = isSolo5 ? "Dobierz kart\u0119 (sam)" : "Gracz po prawej czyta kart\u0119";
    const pick = mode === "quest" ? questPickHtml(terrain) : `<div class="xq-pick">
        <button type="button" class="xq-tile${mode === "now" ? " is-on" : ""}" data-xq="now">
          <span class="xq-ico"><img src="./img/gold/coin-gold.png" alt="" /></span><strong>Efekt od razu</strong><small>z\u0142oto, karty, eliksir \u2014 popraw ni\u017Cej</small>
        </button>
        <button type="button" class="xq-tile" data-xq="quest">
          <span class="xq-ico"><img src="./img/actions/quest-mark.png" alt="" /></span><strong>Karta m\xF3wi: zadanie</strong><small>wybierz obszar z \u017Cetonu</small>
        </button>
      </div>`;
    return `
    ${pick}
    <div class="xq-secs">${questsSectionHtml(player)}${trailsSectionHtml(player)}</div>
    ${resourceAdjustHtml(player)}
    <details class="fx-more"><summary>Zasady \xB7 ${escapeHtml4(who)} \xB7 talia: ${escapeHtml4(deckLabel)}</summary>
      <p>Czytasz wst\u0119p i 2 opcje bez rezultat\xF3w, wybierasz jedn\u0105 i s\u0142yszysz tylko jej rezultat. Brak z\u0142ota na opcj\u0119 = nie mo\u017Cesz jej wybra\u0107.</p>
      <p><strong>Zadanie</strong> jest tylko wtedy, gdy rezultat tak m\xF3wi: gracz po prawej k\u0142adzie z wierzchu \u017Ceton obszaru wskazanego terenu na karcie, a karta le\u017Cy po prawej od Twojej planszetki. Wej\u015Bcie na ten obszar je wype\u0142nia. Nie wype\u0142nisz \u2014 bez kary.</p>
    </details>`;
  }
  function questPickHtml(terrain) {
    if (!terrain) {
      return `<div class="xq-step"><p class="xq-kicker">Jaki teren ma \u017Ceton obszaru z karty?</p>
      <div class="xq-pick xq-pick--3">${QTERR.map((t) => `<button type="button" class="xq-tile" data-xq-terrain="${t}"><span class="xq-ico">${ICO[t]()}</span><strong>${QTERR_LABEL[t]}</strong></button>`).join("")}
      <button type="button" class="xq-tile xq-tile--back" data-xq="cancel"><strong>Anuluj</strong></button></div></div>`;
    }
    const locs = LOCATIONS.filter((l) => l.terrain === terrain);
    return `<div class="xq-step"><p class="xq-kicker">${QTERR_LABEL[terrain]} \u2014 numer obszaru z \u017Cetonu</p>
    <div class="xq-nums">${locs.map((l) => `<button type="button" class="xq-num" data-xq-area="${escapeHtml4(l.id)}"><b>${l.number}</b><small>${escapeHtml4(l.name)}</small></button>`).join("")}
    <button type="button" class="xq-num xq-num--back" data-xq="cancel"><b>\u2190</b><small>wr\xF3\u0107</small></button></div></div>`;
  }
  function questsSectionHtml(player) {
    const list = ensureQuests(player).filter((q) => !q.trackTerrain);
    if (!list.length) return "";
    return `<div class="xq-sec"><h3>${ICO.quest()} Zadania</h3><ul>${list.map((q) => {
      const loc = locById(q.locationId);
      return `<li>${loc ? `<b class="xq-badge">${loc.number}</b> ${escapeHtml4(loc.name)}` : escapeHtml4(q.title || "Zadanie")}
      <button type="button" class="xq-x" data-quest-done="${escapeHtml4(q.id)}" title="Usu\u0144 zadanie" aria-label="Usu\u0144 zadanie">\u2715</button></li>`;
    }).join("")}</ul></div>`;
  }
  function trailsSectionHtml(player) {
    const tr = player?.trails || {};
    const rows = QTERR.filter((t) => tr[t]?.kind === "trail");
    const pend = ensureQuests(player).filter((q) => q.trackTerrain);
    if (!rows.length && !pend.length) return "";
    return `<div class="xq-sec"><h3>${ICO.monster()} \u017Betony tropu</h3><ul>${pend.map((q) => {
      const loc = locById(q.locationId);
      return `<li>${ICO[q.trackTerrain]?.() || ""} \u017Ceton z 1 z\u0142otem${loc ? ` \u2192 ${escapeHtml4(loc.name)}` : ""}</li>`;
    }).join("")}${rows.map((t) => {
      const loc = tr[t].locId ? locById(tr[t].locId) : null;
      return `<li>${ICO[t]()} ${QTERR_LABEL[t]}${loc ? ` \u2192 ${escapeHtml4(loc.name)}` : ""}</li>`;
    }).join("")}</ul></div>`;
  }
  function resourceAdjustHtml(player, { title = "Co si\u0119 zmieni\u0142o?" } = {}) {
    if (!player) return "";
    const c = player.cards ?? 0, g = player.gold ?? 0, e = player.elixirs ?? 0;
    const stackArt = (field, n, src, max, cls) => {
      if (n <= 0) return `<span class="xq-art xq-art--${cls} xq-art--empty"><i>brak</i></span>`;
      const shown = Math.min(n, max);
      const imgs = Array.from({ length: shown }, (_, i) => `<img src="${src}" alt="" style="--i:${i};--n:${shown}" />`).join("");
      return `<span class="xq-art xq-art--${cls}" data-n="${n}">${imgs}${n > max ? `<b class="xq-more">\xD7${n}</b>` : ""}</span>`;
    };
    const ART2 = {
      cards: (n) => stackArt("cards", n, "./img/cards/action/common-back.png", 8, "cards"),
      gold: (n) => stackArt("gold", n, "./img/gold/coin-gold.png", 10, "gold"),
      elixirs: (n) => stackArt("elixirs", n, "./img/cards/elixir-back.webp", 4, "elixir")
    };
    const row = (field, label, val, name) => `
    <div class="xq-res xq-res--${field}" title="${label}">
      ${ART2[field](val)}
      <div class="xq-res__ctl">
        <button type="button" class="xq-pm" data-adj="${field}" data-delta="-1" aria-label="mniej: ${label}">\u2212</button>
        <strong class="xq-res__n">${val}</strong>
        <button type="button" class="xq-pm xq-pm--plus" data-adj="${field}" data-delta="1" aria-label="wi\u0119cej: ${label}">+</button>
      </div>
      <small>${name}</small>
    </div>`;
    const attrImgs = ["attack", "defense", "alchemy", "specialty"].map((a) => `<img src="./img/actions/attr-${a}.png" alt="" />`).join("");
    return `
    <div class="xq-changed">
      <h3>${escapeHtml4(title)}</h3>
      <div class="xq-res-row">
        ${row("cards", "karty", c, plw(c, "karta", "karty", "kart"))}
        ${row("gold", "z\u0142oto", g, "z\u0142ota")}
        ${row("elixirs", "eliksiry", e, plw(e, "eliksir", "eliksiry", "eliksir\xF3w"))}
        <button type="button" class="xq-attrs" data-open-attrs="1"><span class="xq-attrs__art">${attrImgs}</span><strong>Atrybuty</strong><small>otw\xF3rz planszetk\u0119</small></button>
      </div>
    </div>`;
  }
  function questArrivalHtml(player, locId) {
    const list = ensureQuests(player).filter((q) => q.locationId === locId);
    if (!list.length) return "";
    const loc = locById(locId);
    return `
    <div class="guide-box guide-quest-hit" role="alert">
      <p class="step-kicker" style="margin:0">${ICO.quest()} Zadanie na tym polu</p>
      <h3 style="margin:0.25rem 0 0.4rem">Jeste\u015B na <strong>${escapeHtml4(loc?.name || "?")}</strong></h3>
      <p class="lead" style="margin:0"><strong>Faza I</strong> \u2014 mo\u017Cesz <em>opcjonalnie</em> rozwi\u0105za\u0107 zadanie teraz (Event z nr poni\u017Cej). To <strong>nie</strong> jest faza II.</p>
      <p class="note" style="margin:0.35rem 0 0">Je\u015Bli na polu jest te\u017C potw\xF3r: zadanie rozwi\u0105zujesz w fazie I (opcjonalnie). W fazie II wybierasz <strong>tylko 1</strong> \u2014 walka jest <em>opcjonalna</em> (mo\u017Cesz zamiast niej medytowa\u0107 albo eksplorowa\u0107).</p>
      <ul class="checklist">
        ${list.map(
      (q) => `
          <li>
            <strong>${escapeHtml4(q.title || "Zadanie")}</strong>
            ${q.eventCard ? ` \u2014 gracz po prawej bierze kart\u0119 zdarzenia <strong>#${escapeHtml4(String(q.eventCard))}</strong> i czyta.` : " \u2014 sprawd\u017A kart\u0119 zadania (nr zdarzenia)."}
            ${q.note ? `<div class="note">${escapeHtml4(q.note)}</div>` : ""}
            ${q.trackTerrain ? `<button type="button" class="btn btn-primary" data-track-claim="${escapeHtml4(q.id)}">We\u017A 1 z\u0142oto z \u017Cetonu i odwr\xF3\u0107 go w trop</button>` : `<button type="button" class="btn btn-primary" data-quest-done="${escapeHtml4(q.id)}">Rozwi\u0105zane \u2014 usu\u0144 zadanie</button>`}
          </li>`
    ).join("")}
      </ul>
    </div>
  `;
  }

  // js/views/board.js
  var tableOverlayHtml;
  var bindTableOverlay;
  var activePlayer;
  var appEl2;
  var bindMonsterPanelControls;
  var finishMoveTo;
  var go2;
  var isSolo2;
  var render2;
  var saveState2;
  var schoolById;
  var shell2;
  var state2;
  function registerViewContext2(ctx2) {
    ({ tableOverlayHtml, bindTableOverlay, activePlayer, appEl: appEl2, bindMonsterPanelControls, finishMoveTo, go: go2, isSolo: isSolo2, render: render2, saveState: saveState2, schoolById, shell: shell2, state: state2 } = ctx2);
  }
  var MON_ART = { I: "monster-barghest", II: "monster-bies", III: "monster-strzyga" };
  var medal = (id) => `./img/schools/${id}.webp?v=11`;
  function stolMonstersHtml(board) {
    return `<div class="stol-mons">${MONSTER_TERRAINS.map((terrain) => {
      const cur = monsterOccupyingTerrain(board, terrain);
      const lv = cur?.level || "I";
      const ico = ICO[terrain] ? ICO[terrain]() : "";
      return cur ? `<div class="stol-mon"><img class="stol-mon__art" src="./img/cards/${MON_ART[lv] || MON_ART.I}.webp" alt="" /><span class="stol-mon__ter">${ico}</span><b class="stol-mon__lv">${lv}</b><span class="stol-mon__txt"><strong>#${cur.loc.number}</strong> ${escapeHtmlLite2(cur.loc.name)}</span></div>` : `<div class="stol-mon is-empty"><span class="stol-mon__ter">${ico}</span><span class="stol-mon__txt">brak potwora</span></div>`;
    }).join("")}</div>`;
  }
  var escapeHtmlLite2 = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function stolPlayersHtml(roster, activeIndex) {
    return `<div class="stol-pls">${roster.map((p, i) => {
      const rep = p.reputation || 0;
      const pips = [0, 1, 2, 3].map((n) => `<i class="${n < rep ? "is-on" : ""}"></i>`).join("");
      return `<div class="stol-pl ${i === activeIndex ? "is-active" : ""}"><img class="stol-pl__logo" src="${medal(p.schoolId)}" alt="" /><span class="stol-pl__who"><strong>${escapeHtmlLite2(p.name)}</strong><small>${i === activeIndex ? "teraz gra" : "czeka"}</small></span><span class="stol-pl__n" title="Z\u0142oto"><img src="./img/gold/coin-gold.png" alt="" />${p.gold ?? 0}</span><span class="stol-pl__n" title="Karty na r\u0119ce"><img src="./img/cards/action/common-back.png" alt="" />${p.cards ?? 0}</span><span class="stol-pl__n" title="Eliksiry">${ICO.elixir()}${p.elixirs ?? 0}</span><span class="stol-pl__rep" title="Reputacja ${rep}/4"><span class="stol-pips">${pips}</span><b>${rep}/4</b></span></div>`;
    }).join("")}</div>`;
  }
  function renderBoard() {
    const board = state2.board;
    shell2(`
    <section class="panel stol-hud">
      <div class="stol-table">
        <div class="setup-board-preview setup-board-preview--coach setup-board-preview--deal setup-board-preview--explore setup-board-preview--elixir setup-board-preview--monsters table-static setup-screen--deal-pool setup-screen--explore-decks setup-screen--elixir-deck setup-screen--monster-stacks setup-screen--main-deck-settled">
          ${mapSvgHtml(board, state2.roster, {
      schoolById,
      setupPreview: true,
      setupMapPawns: true,
      setupCoachPhase: 9,
      tableMonsters: true,
      highlightFromId: board.highlightFrom || board.movePrompt?.fromId || (activePlayer()?.nowDoing === "faza1" ? activePlayer()?.locationId : null)
    })}
          ${tableOverlayHtml()}
        </div>
      </div>
      <aside class="stol-side">
        <header class="stol-head"><h1>St\xF3\u0142</h1></header>
        <section class="stol-box"><h2>Gracze</h2>${stolPlayersHtml(state2.roster, state2.activeIndex)}
          <details class="stol-edit"><summary>Popraw liczby graczy</summary><div class="stol-edit__body">
            ${mapToolbarHtml(board, state2.roster)}
            <div class="tracker-list">${playerTrackerHtml(state2.roster, { schoolById, isSolo: isSolo2(), activeIndex: state2.activeIndex, START_RESOURCES, players: state2.players })}</div>
          </div></details>
        </section>
        <section class="stol-box"><h2>Potwory na mapie</h2>${stolMonstersHtml(board)}
          <details class="stol-edit"><summary>Zmie\u0144 numer lub poziom</summary><div class="stol-edit__body">${monstersPanelHtml(board, state2.players || 1, state2.roster?.[0]?.name || "", { live: true })}</div></details>
        </section>
        <section class="stol-box"><h2>Wybrany obszar</h2>
          <div id="stol-loc-panel">${selectedLocPanel(board, state2.roster)}</div>
          ${(board.highlightFrom || activePlayer()?.nowDoing === "faza1") && activePlayer()?.locationId ? neighborPickerHtml(board.highlightFrom || activePlayer().locationId, { player: activePlayer(), monsters: board.monsters }) : ""}
          ${movePromptHtml(board, state2.roster)}
          ${board.movePrompt ? `<div class="actions"><button type="button" class="btn btn-secondary" id="dismiss-move-prompt">Anuluj ten ruch (cofnij pionek)</button></div>` : ""}
        </section>
        <div class="stol-actions">
          <button class="btn btn-primary" id="to-turn">Prowad\u017A tur\u0119</button>
          <button class="btn btn-secondary" id="to-icons">Symbole</button>
          <button class="btn btn-secondary" id="reset-board">Wyczy\u015B\u0107 map\u0119</button>
        </div>
      </aside>
    </section>
  `);
    bindMonsterPanelControls();
    bindTableOverlay();
    appEl2.querySelectorAll(".map-node").forEach((g) => {
      g.addEventListener("click", () => {
        state2.board.selectedLoc = g.getAttribute("data-loc");
        state2.board.placeError = null;
        saveState2();
        appEl2.querySelectorAll(".map-node-selected").forEach((n) => n.classList.remove("map-node-selected"));
        appEl2.querySelectorAll(`.map-node[data-loc="${state2.board.selectedLoc}"]`).forEach((n) => n.classList.add("map-node-selected"));
        const panel = appEl2.querySelector("#stol-loc-panel");
        if (panel) panel.innerHTML = selectedLocPanel(state2.board, state2.roster);
      });
    });
    const dismissMove = appEl2.querySelector("#dismiss-move-prompt");
    if (dismissMove) {
      dismissMove.addEventListener("click", () => {
        const mp = state2.board.movePrompt;
        if (mp && state2.roster[mp.playerIdx]) {
          state2.roster[mp.playerIdx].locationId = mp.fromId;
          state2.board.selectedLoc = mp.fromId;
        }
        state2.board.movePrompt = null;
        saveState2();
        render2();
      });
    }
    appEl2.querySelectorAll("[data-move-to]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const toId = btn.getAttribute("data-move-to");
        const pl2 = activePlayer();
        if (!pl2?.locationId || !toId) return;
        const fromId = pl2.locationId;
        if (!neighborsOf(fromId).includes(toId)) {
          window.alert("To nie jest s\u0105siad po \u015Bcie\u017Cce.");
          return;
        }
        pl2.locationId = toId;
        pl2.nowDoing = "faza1";
        state2.board.selectedLoc = toId;
        state2.board.highlightFrom = fromId;
        state2.board.movePrompt = {
          playerIdx: state2.activeIndex,
          fromId,
          toId,
          costId: null
        };
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-move-cost]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mp = state2.board.movePrompt;
        if (!mp) return;
        const pl2 = state2.roster[mp.playerIdx];
        if (!pl2) return;
        const costId = btn.getAttribute("data-move-cost");
        const result = applyMoveCost(pl2, costId);
        if (!result.ok) {
          window.alert(result.reason);
          return;
        }
        mp.costId = costId;
        state2.board.movePrompt = null;
        state2.board.highlightFrom = null;
        state2.board.selectedLoc = mp.toId;
        pl2.locationId = mp.toId;
        state2.activeIndex = mp.playerIdx;
        pl2.nowDoing = "faza1";
        saveState2();
        go2("turn");
        finishMoveTo(pl2, mp.toId, costId);
      });
    });
    appEl2.querySelectorAll("[data-rep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const n = Number(btn.dataset.rep);
        const p = state2.roster[i];
        if (p) {
          p.reputation = n;
          noteReputationClaim(state2.board, p.schoolId, n);
        }
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-cards-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const d = Number(btn.dataset.cardsDelta);
        const p = state2.roster[i];
        if (!p) return;
        p.cards = Math.max(0, Math.min(20, (p.cards || 0) + d));
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-gold-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const d = Number(btn.dataset.goldDelta);
        const p = state2.roster[i];
        if (!p) return;
        p.gold = Math.max(0, Math.min(99, (p.gold || 0) + d));
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-elixir-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const d = Number(btn.dataset.elixirDelta);
        const p = state2.roster[i];
        if (!p) return;
        p.elixirs = Math.max(0, Math.min(4, (p.elixirs || 0) + d));
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll(".tracker-card [data-quest-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const id = btn.getAttribute("data-quest-done");
        const p = state2.roster[i];
        if (!p || !id) return;
        ensureQuests(p);
        p.quests = p.quests.filter((q) => q.id !== id);
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-now]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const now = btn.dataset.now;
        if (state2.roster[i]) {
          state2.roster[i].nowDoing = now;
          if (now !== "czekam") state2.activeIndex = i;
          if (now === "faza1") {
            if (!state2.roster[i].locationId) placeAtSchool(state2.roster[i], { force: true });
            state2.board.highlightFrom = state2.roster[i].locationId;
          } else {
            state2.board.highlightFrom = null;
          }
        }
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-apply-fatigue]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const p = state2.roster[i];
        if (!p || p.reputation >= 4) return;
        const next2 = p.reputation + 1;
        const lose = fatigueForReputation(next2);
        if (!window.confirm(
          next2 >= 4 ? `+1 reputacja \u2192 4: to koniec gry (wygrana walk\u0105), bez zm\u0119czenia.` : `+1 reputacja \u2192 ${next2}. Usun\u0105\u0107 z gry ${lose} kart(y) z r\u0119ki (uproszczenie trackera)? Na stole mo\u017Cesz bra\u0107 te\u017C z talii/odrzuconych.`
        )) {
          return;
        }
        p.reputation = next2;
        noteReputationClaim(state2.board, p.schoolId, next2);
        p.cards = Math.max(0, (p.cards || 0) - lose);
        saveState2();
        render2();
      });
    });
    appEl2.querySelectorAll("[data-apply-draw7]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.idx);
        const p = state2.roster[i];
        if (!p) return;
        const hint = phase3DrawHint(p.cards || 0, p.phase3Target || 3);
        p.cards = hint.afterDraw;
        saveState2();
        render2();
      });
    });
    appEl2.querySelector("#to-turn").addEventListener("click", () => go2("turn"));
    appEl2.querySelector("#to-icons").addEventListener("click", () => go2("icons"));
    appEl2.querySelector("#reset-board").addEventListener("click", () => {
      if (!window.confirm("Wyczy\u015Bci\u0107 tylko map\u0119 (potwory i pozycje wied\u017Amin\xF3w)?")) return;
      state2.board = defaultBoard();
      state2.roster.forEach((p) => {
        p.locationId = null;
      });
      saveState2();
      render2();
    });
  }

  // js/lexicon.js
  var ATTRIBUTES = [
    {
      id: "atak",
      name: "Atak",
      body: "Ile kart dobierasz na koniec swojej tury walki (po kombinacji), \xB1 modyfikatory z kart. Tor (poziomy I\u2013V): +1, +2, +3, +4, +4. Limit kart akcji na r\u0119ce: 7."
    },
    {
      id: "obrona",
      name: "Obrona",
      body: "Najwy\u017Cszy poziom tarczy, jaki mo\u017Cesz osi\u0105gn\u0105\u0107. Tor (I\u2013V): 1, 2, 3, 4, 4 \u2014 tarcza ma wi\u0119c max 4 (tor tarczy na planszetce: 0\u20134). +1 obrona \u2192 natychmiast +1 tarcza. Tarcza nigdy > obrona. Po walce ustaw tarcz\u0119 = obrona."
    },
    {
      id: "alchemia",
      name: "Alchemia",
      body: "Tor (I\u2013V): 1, 2, 3, 4, 4. +1 alchemia \u2192 dobierz 1 eliksir. W ca\u0142ej walce mo\u017Cesz zu\u017Cy\u0107 \u0142\u0105cznie tyle eliksir\xF3w, ile wynosi alchemia. Limit posiadania: 4 eliksiry (niezale\u017Cnie od poziomu alchemii \u2014 jest wydrukowany na planszetce)."
    },
    {
      id: "zdolnosc",
      name: "Zdolno\u015B\u0107 specjalna (szko\u0142a)",
      body: "Unikalna dla szko\u0142y. Raz na walk\u0119 (chyba \u017Ce inaczej). Po podniesieniu poziomu nie u\u017Cywasz efekt\xF3w ni\u017Cszych poziom\xF3w. Trening tylko w swojej szkole."
    }
  ];
  var SCHOOL_SPECIALTIES = [
    {
      id: "wilk",
      hero: "Erim",
      name: "Szko\u0142a Wilka \u2014 szermierka",
      body: "Raz na walk\u0119, gdy zagrasz kombinacj\u0119 3+ kart: mo\u017Cesz zada\u0107 dodatkowe obra\u017Cenia; od II poziomu tak\u017Ce dobra\u0107 dodatkowe karty.",
      levels: "Symbole obra\u017Ce\u0144 (kreski na planszetce) / dob\xF3r kart: I: 1/0 \xB7 II: 1/1 \xB7 III: 1/2 \xB7 IV\u2013V: 2/2."
    },
    {
      id: "gryf",
      hero: "Godryk",
      name: "Szko\u0142a Gryfa \u2014 magia",
      body: "Raz na walk\u0119: dobierz 1 kart\u0119 z wierzchu stosu odrzuconych, potem mo\u017Cesz odrzuci\u0107 cz\u0119\u015B\u0107 kart z r\u0119ki. Na IV\u2013V: przejrzyj ca\u0142y stos odrzuconych i we\u017A dowoln\u0105 1 na r\u0119k\u0119.",
      levels: "I: we\u017A 1 kart\u0119 ze stosu i odrzu\u0107 2 z r\u0119ki \xB7 II: we\u017A 1 i odrzu\u0107 1 \xB7 III: we\u017A 1, nic nie odrzucasz \xB7 IV\u2013V: przejrzyj stos odrzuconych i we\u017A dowoln\u0105 kart\u0119."
    },
    {
      id: "niedzwiedz",
      hero: "Ryfar",
      name: "Szko\u0142a Nied\u017Awiedzia \u2014 zbroja",
      body: "Raz na walk\u0119, w Twojej turze walki, gdy tarcza = 0: natychmiast dobierz z talii wytrzyma\u0142o\u015Bci; od II tak\u017Ce podnie\u015B tarcz\u0119.",
      levels: "I: dobierasz 1 kart\u0119 \xB7 II: 1 karta i tarcza +1 \xB7 III: 2 karty i tarcza +1 \xB7 IV\u2013V: 2 karty i tarcza +2."
    },
    {
      id: "kot",
      hero: "Kylar",
      name: "Szko\u0142a Kota \u2014 szybko\u015B\u0107",
      body: "Raz na walk\u0119, w pierwszej turze walki: podejrzyj wierzchnie karty talii wytrzyma\u0142o\u015Bci; cz\u0119\u015B\u0107 od\u0142\xF3\u017C na wierzch w wybranej kolejno\u015Bci, reszt\u0119 we\u017A na r\u0119k\u0119. Na I, IV i V: wszystkie podejrzane zostaj\u0105 na r\u0119ce.",
      levels: "Podgl\u0105dasz / bierzesz na r\u0119k\u0119: I: 1/1 \xB7 II: 3/1 \xB7 III: 3/2 \xB7 IV\u2013V: 3/3."
    },
    {
      id: "zmija",
      hero: "Jasper",
      name: "Szko\u0142a \u017Bmii \u2014 zatruta stal",
      body: "Raz na walk\u0119, gdy przeciwnik odrzuca karty w wyniku Twojego ataku: podejrzyj/przestaw wierzchnie karty jego talii (liczba z toru); od II mo\u017Cesz te\u017C odrzuci\u0107 wskazan\u0105 liczb\u0119 \u2014 wtedy musisz to zrobi\u0107.",
      levels: "Podgl\u0105dasz / odrzucasz: I: 3/0 \xB7 II: 2/1 \xB7 III: 4/1 \xB7 IV\u2013V: 4/2."
    }
  ];
  function schoolBoardScanSrc(id) {
    return `./img/planszetki/${id}.jpg`;
  }
  function schoolBoardScanHtml(s) {
    return `<details class="school-board-scan"><summary>Poka\u017C planszetk\u0119${s.hero ? ` (${s.hero})` : ""}</summary><img src="${schoolBoardScanSrc(s.id)}" alt="Planszetka szko\u0142y \u2014 ${s.name}" loading="lazy" decoding="async" style="max-width:100%;height:auto" /></details>`;
  }
  var ATTRIBUTE_TROPHIES = [
    { id: "atak", name: "Atak V", effect: "W ka\u017Cdej swojej turze walki: je\u015Bli nie masz kart w swojej talii wytrzyma\u0142o\u015Bci, zadaj 1 obra\u017Cenie." },
    { id: "obrona", name: "Obrona V", effect: "Raz na walk\u0119: gdy odrzucasz 1 albo wi\u0119cej kart w wyniku ataku przeciwnika, podnie\u015B sw\xF3j poziom tarczy o 2." },
    { id: "alchemia", name: "Alchemia V", effect: "Raz na walk\u0119: w swojej pierwszej turze walki dobierz 2 karty eliksir\xF3w." },
    { id: "zdolnosc", name: "Zdolno\u015B\u0107 specjalna V", effect: "Po skorzystaniu ze swojej zdolno\u015Bci specjalnej wybierz: zadaj 1 obra\u017Cenie swojemu przeciwnikowi albo dobierz 2 karty ze swojej talii wytrzyma\u0142o\u015Bci." }
  ];
  var SCHOOL_TROPHIES = [
    { id: "niedzwiedz", name: "Szko\u0142a Nied\u017Awiedzia", effect: "Raz na walk\u0119: je\u015Bli w Twojej turze walki Tw\xF3j poziom tarczy wynosi 0, podnie\u015B go o 1." },
    { id: "wilk", name: "Szko\u0142a Wilka", effect: "Raz na walk\u0119: je\u015Bli zagrasz kombinacj\u0119 3 albo wi\u0119cej kart, zadaj 1 dodatkowe obra\u017Cenie." },
    { id: "zmija", name: "Szko\u0142a \u017Bmii", effect: "Raz na walk\u0119: gdy Tw\xF3j przeciwnik odrzuca 1 albo wi\u0119cej kart w wyniku Twojego ataku, zadaj 1 obra\u017Cenie. Je\u015Bli to zrobisz, dobierz o 1 kart\u0119 mniej na koniec tej tury walki." },
    { id: "kot", name: "Szko\u0142a Kota", effect: "Raz na walk\u0119: w swojej pierwszej turze walki dobierz 1 kart\u0119 ze swojej talii wytrzyma\u0142o\u015Bci." },
    { id: "gryf", name: "Szko\u0142a Gryfa", effect: "Raz na walk\u0119: dobierz 1 kart\u0119 z wierzchu swojego stosu kart odrzuconych. Nast\u0119pnie odrzu\u0107 1 kart\u0119 ze swojej r\u0119ki." }
  ];
  function trophyCardHtml(t) {
    return `<li><strong>${t.name}</strong><div>${t.effect}</div><details class="school-board-scan"><summary>Poka\u017C kart\u0119</summary><img src="./img/trophy-cards/${t.id}.jpg" alt="Karta trofeum: ${t.name}" loading="lazy" decoding="async" style="max-width:260px;width:100%;height:auto" /></details></li>`;
  }
  var TROPHIES_LEXICON = `
  <h3>Karty trofe\xF3w \u2014 sk\u0105d si\u0119 bior\u0105 i co robi\u0105</h3>
  <p>Trofeum to karta, za kt\xF3r\u0105 ro\u015Bnie reputacja (4. reputacji = wygrana). S\u0105 trzy sposoby, \u017Ceby je zdoby\u0107:</p>
  <ul class="checklist">
    <li><strong>Pokonany potw\xF3r</strong> \u2014 podstawowy spos\xF3b; dostajesz kart\u0119 trofeum potwora.</li>
    <li><strong>Wygrana walka z wied\u017Aminem</strong>, kt\xF3r\u0105 Ty zacz\u0105\u0142e\u015B (jeste\u015B aktywnym graczem): bierzesz od niego trofeum jego <em>szko\u0142y</em>. Z ka\u017Cdej szko\u0142y mo\u017Cesz mie\u0107 tylko 1 takie trofeum \u2014 je\u015Bli ju\u017C je masz, nie bierzesz drugiego (i nie dostajesz reputacji ani zm\u0119czenia). Je\u015Bli wygra obro\u0144ca, nic nie zabiera.</li>
    <li><strong>Medytacja</strong> w fazie II, gdy kt\xF3ry\u015B atrybut jest na <strong>V</strong> poziomie: bierzesz trofeum <em>tego atrybutu</em> (Atak, Obrona, Alchemia albo Zdolno\u015B\u0107 specjalna), o ile jeszcze go nie masz. Medytacja nigdy nie ko\u0144czy gry.</li>
  </ul>
  <p>Po zdobyciu karty: przeczytaj g\u0142o\u015Bno tekst u g\xF3ry, +1 reputacji, zm\u0119czenie (usuwasz z gry tyle kart akcji, ile wskazuje tor reputacji), na ko\u0144cu wsu\u0144 kart\u0119 pod planszetk\u0119 tak, by zdolno\u015B\u0107 by\u0142a widoczna \u2014 trofea szk\xF3\u0142 pod g\xF3rn\u0105 kraw\u0119d\u017A, trofea atrybut\xF3w pod doln\u0105. 4. i kolejne trofea nie kosztuj\u0105 ju\u017C \u017Cadnych kart akcji (FAQ). Opis na g\xF3rze karty to tylko fabu\u0142a, liczy si\u0119 ramka na dole.</p>
  <h3>Trofea atrybut\xF3w (poziom V)</h3>
  <ul class="checklist">${ATTRIBUTE_TROPHIES.map(trophyCardHtml).join("")}</ul>
  <h3>Trofea szk\xF3\u0142 (za wygran\u0105 walk\u0119 z wied\u017Aminem)</h3>
  <ul class="checklist">${SCHOOL_TROPHIES.map(trophyCardHtml).join("")}</ul>
  <p class="note">Efekty \u201Eraz na walk\u0119\u201D s\u0105 zawsze opcjonalne (FAQ). Teksty przepisano z kart; zdj\u0119cia kart s\u0105 obci\u0119te przy kraw\u0119dzi skanu, a na karcie Alchemii ostatnia linijka jest uci\u0119ta \u2014 \u201Edobierz 2 karty eliksir\xF3w\u201D przeczytano z widocznego fragmentu i nie ma tego w instrukcji.</p>
`;
  var COMBAT_STEPS = `
  <h3>Tura walki wied\u017Amina (4 kroki)</h3>
  <ol class="checklist">
    <li><strong>1. Eliksiry / zdolno\u015B\u0107 / ekwipunek i trofea</strong> \u2014 eliksiry \u0142\u0105cznie \u2264 alchemii w ca\u0142ej walce; zdolno\u015B\u0107 raz na walk\u0119; efekty \u201Eraz na walk\u0119\u201D opcjonalne.</li>
    <li><strong>2. Kombinacja</strong> \u2014 zagraj \u22651 kart\u0119 z r\u0119ki (obowi\u0105zkowe, je\u015Bli masz karty). Kolejne musz\u0105 pasowa\u0107 przed\u0142u\u017Ceniami. 1 karta na r\u0119ce = grasz t\u0119 jedn\u0105.</li>
    <li><strong>3. Rozpatrzenie</strong> \u2014 suma symboli obra\u017Ce\u0144: potw\xF3r zrzuca tyle kart ze swojej talii walki. Inne symbole (tarcza, \xB1dob\xF3r\u2026) wg ikon.</li>
    <li><strong>4. Dob\xF3r</strong> \u2014 z talii wytrzyma\u0142o\u015Bci dobierz = poziom <strong>Ataku</strong> \xB1 modyfikatory. Na r\u0119k\u0119. Limit 7 w walce = stop. Wynik 0 lub mniej = nic nie dobierasz. Sko\u0144czy\u0142a si\u0119 talia? <strong>W walce jej nie tasujesz</strong> \u2014 po prostu przestajesz dobiera\u0107.</li>
  </ol>
  <p class="tip"><strong>Co liczy\u0107?</strong> Obra\u017Cenia = liczba mieczy/symboli obra\u017Ce\u0144 na zagranych kartach (i eliksirach). Atak na planszetce = ile kart dobierasz po swoim ataku. Talia potwora = jego \u017Cycie.</p>
  <p class="tip">Potw\xF3r: szar\u017Ca albo ugryzienie \u2192 odkryj 1 kart\u0119 walki \u2192 efekty. Solo: ko\u015B\u0107 1\u20133 szar\u017Ca / 4\u20136 ugryzienie.</p>
  <p class="warn">Obra\u017Cenia na Ciebie: najpierw tarcza, potem wierzch Twojej talii wytrzyma\u0142o\u015Bci, potem r\u0119ka (typowo; wyj\u0105tki na karcie potwora).</p>
`;
  var LEVEL_UP = `
  <h3>Awans poziomu wied\u017Amina</h3>
  <p>Gdy <strong>wszystkie 4</strong> znaczniki atrybut\xF3w s\u0105 <em>powy\u017Cej</em> aktualnego poziomu wied\u017Amina \u2192 awans natychmiast.</p>
  <ul class="checklist">
    <li>Na poziom II lub III: dobierz <strong>1</strong> kart\u0119 z talii akcji.</li>
    <li>Na poziom IV lub V: dobierz <strong>2</strong> karty.</li>
    <li>Poziom wied\u017Amina nie spada, nawet gdy atrybuty spadn\u0105.</li>
    <li>Atrybut na V nie mo\u017Ce by\u0107 obni\u017Cony.</li>
  </ul>
`;
  var TRAIL_LEXICON = `
  <h3>\u017Beton obszaru vs \u017Ceton tropu</h3>
  <ul class="checklist">
    <li><strong>\u017Beton obszaru</strong> \u2014 \u017Ceton z puli las/g\xF3ry/woda obok planszy. Jedna strona: nazwa lokacji, druga: symbol terenu.</li>
    <li><strong>Zadanie tropienia</strong> \u2014 \u017Ceton le\u017Cy u Ciebie <em>nazw\u0105 do g\xF3ry</em> + 1 z\u0142oto na nim. Cel: doj\u015B\u0107 ruchem na t\u0119 lokacj\u0119.</li>
    <li><strong>\u017Beton tropu</strong> \u2014 po doj\u015Bciu zbierasz z\u0142oto i odwracasz \u017Ceton na symbol terenu. Oznacza, \u017Ce tropisz potwora z tego terenu \u2192 w walce z nim cz\u0119sto <strong>zaczynasz pierwszy</strong>.</li>
    <li>Max <strong>1 trop na rodzaj terenu</strong>. Konflikt (nowy tego samego) \u2192 stare zadanie/trop znika bez z\u0142ota z \u017Cetonu (FAQ #10).</li>
  </ul>
`;
  var WHAT_WE_DONT_HAVE = `
  <h3>Czego poradnik NIE zast\u0105pi</h3>
  <p class="lead">Nie mam dost\u0119pu do pe\u0142nej bazy ilustracji ani pe\u0142nych tekst\xF3w wszystkich kart z pude\u0142ka.</p>
  <ul class="checklist">
    <li><strong>28 kart potwor\xF3w</strong> \u2014 PW i zdolno\u015B\u0107 czytaj z karty na stole (poradnik prowadzi procedur\u0119 walki).</li>
    <li><strong>90 kart akcji + startowe</strong> \u2014 teksty i symbole z kart fizycznych.</li>
    <li><strong>28 eliksir\xF3w, ekwipunek, towarzysze</strong> \u2014 efekty z karty / zdarzenia.</li>
    <li><strong>72 eksploracji + 56 zdarze\u0144</strong> \u2014 fabularne teksty zawsze z karty (poradnik m\xF3wi tylko <em>jak</em> czyta\u0107 A/B).</li>
  </ul>
  <p class="tip">Tak ma by\u0107: przy stole karty = tre\u015B\u0107, telefon/laptop = kto kiedy co robi i FAQ. Pe\u0142ne skopiowanie wszystkich kart do sieci \u0142ama\u0142oby prawa CDPR/Go On Board.</p>
`;
  var FAQ_BASICS = `
  <h3>Drobiazgi z FAQ, o kt\xF3re \u0142atwo si\u0119 potkn\u0105\u0107</h3>
  <ul class="checklist">
    <li><strong>Pusta talia akcji:</strong> kiedy musisz dobra\u0107 kart\u0119, a talia jest pusta, zawsze tasujesz swoje odrzucone i dobierasz dalej \u2014 nie tylko w fazie III. <em>Wyj\u0105tek: w walce nigdy nie tasujesz</em>, wtedy po prostu przestajesz dobiera\u0107.</li>
    <li><strong>\u201EWe\u017A kart\u0119 z tym symbolem z powrotem na r\u0119k\u0119\u201D:</strong> je\u015Bli zagra\u0142e\u015B w kombinacji kilka takich kart, bierzesz z powrotem wszystkie.</li>
    <li><strong>Kolejno\u015B\u0107 efekt\xF3w w kombinacji:</strong> mo\u017Cesz je rozpatrzy\u0107 w dowolnej kolejno\u015Bci.</li>
    <li><strong>Gdzie odk\u0142ada\u0107 zu\u017Cyte karty:</strong> odrzucone eliksiry id\u0105 na stos odrzuconych eliksir\xF3w obok talii eliksir\xF3w. Odrzucone karty zdarze\u0144, eksploracji i potwor\xF3w odk\u0142adasz gdziekolwiek na st\xF3\u0142. Tylko Twoje karty akcji l\u0105duj\u0105 na Twoim stosie odrzuconych.</li>
    <li><strong>Nagroda \u201Epodnie\u015B atrybut\u201D, a atrybut jest ju\u017C na V:</strong> po prostu nic si\u0119 nie dzieje. Ko\u015Bci\u0105 nie rzucasz drugi raz.</li>
    <li><strong>Koszt karty z eksploracji:</strong> liczy si\u0119 koszt nadrukowany na karcie. Pola puli na planszy (dwa \u201E+1\u201D po lewej, jedno \u201E\u22121\u201D na ko\u0144cu po prawej) zmieniaj\u0105 koszt tylko przy kupowaniu w fazie III.</li>
    <li><strong>Limit 7 kart na r\u0119ce:</strong> je\u015Bli dobranie ma Ci\u0119 przekroczy\u0107, najpierw odrzu\u0107 tyle kart, \u017Ceby\u015B si\u0119 zmie\u015Bci\u0142. W walce przy 7 kartach po prostu nie dobierasz.</li>
    <li><strong>Karty \u201Eraz na walk\u0119\u201D:</strong> zawsze mo\u017Cesz z nich nie skorzysta\u0107.</li>
  </ul>
`;
  function lexiconHtml() {
    const attrs = ATTRIBUTES.map(
      (a) => `<li><strong>${a.name}</strong><div>${a.body}</div></li>`
    ).join("");
    const schools = SCHOOL_SPECIALTIES.map(
      (s) => `<li><strong>${s.name}</strong><div>${s.body}</div><div><em>Wg poziom\xF3w:</em> ${s.levels}</div>${schoolBoardScanHtml(s)}</li>`
    ).join("");
    return `
    ${WHAT_WE_DONT_HAVE}
    <h3>Atrybuty (wszyscy)</h3>
    <ul class="checklist">${attrs}</ul>
    ${LEVEL_UP}
    <h3>Zdolno\u015Bci szk\xF3\u0142 (podstawka)</h3>
    <ul class="checklist">${schools}</ul>
    <p class="note">Liczby przy zdolno\u015Bciach szk\xF3\u0142 spisano ze skan\xF3w planszetek; przy ikonach na planszetce zawsze mo\u017Cesz je sprawdzi\u0107 (rozwi\u0144 podgl\u0105d planszetki).</p>
    ${TROPHIES_LEXICON}
    ${TRAIL_LEXICON}
    ${COMBAT_STEPS}
    ${FAQ_BASICS}
  `;
  }

  // js/views/fight-ui.js
  var esc3 = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function pl(n, one, few, many) {
    const m10 = n % 10;
    const m100 = n % 100;
    const form = n === 1 ? one : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? few : many;
    return `${n} ${form}`;
  }
  var ATTR_TROPHY_ID = { attack: "atak", defense: "obrona", alchemy: "alchemia", specialty: "zdolnosc" };
  function fightGuideHtml({ open: open2 }) {
    const cards = [
      { ico: ICO.shield(), n: 1, t: "Cios zbija najpierw tarcz\u0119", s: "Potem zdejmuje karty z Twojej talii wytrzyma\u0142o\u015Bci (Twoje \u017Cycie)." },
      { ico: `<span class="fx-zero">0</span>`, n: 2, t: "Tarcza 0 \u2014 to jeszcze nie koniec", s: "Walczysz dalej. Tylko kolejne ciosy bol\u0105 bardziej." },
      { ico: ICO.move(), n: 3, t: "Bijecie si\u0119 na zmian\u0119", s: "Ty \u2192 potw\xF3r \u2192 Ty \u2192 potw\xF3r\u2026" },
      { ico: ICO.monster(), n: 4, t: "Potw\xF3r pada, gdy sko\u0144czy mu si\u0119 talia walki", s: "Wygrywasz: z\u0142oto, trofeum, reputacja." },
      { ico: ICO.hand(), n: 5, t: "Ty padasz, gdy nie masz kart w talii ani w r\u0119ce", s: "Dopiero wtedy walka jest przegrana." },
      { ico: ICO.discard(), n: 6, t: "Zosta\u0142o potworowi 0\u20131 kart? Odp\u0119dzony", s: "2 karty lub wi\u0119cej: kl\u0119ska (trop + faza III tylko do 2 kart)." }
    ];
    return `
    <details class="fx-more" id="fx-guide"${open2 ? " open" : ""}>
      <summary>Jak dzia\u0142a walka?</summary>
      <div class="fx-guide">${cards.map((c) => `<div class="fx-gcard"><span class="fx-gnum">${c.n}</span><span class="fx-gico">${c.ico}</span><strong>${c.t}</strong><span>${c.s}</span></div>`).join("")}</div>
      <p class="fx-line"><span class="fx-line__ico">${ICO.trophy()}</span>Trofea zdobywasz: pokonuj\u0105c potwora, pokonuj\u0105c innego wied\u017Amina albo medytuj\u0105c przy atrybucie na V.</p>
    </details>`;
  }
  function useItems(p, { hasTrail, terrainLabel, trailIco }) {
    const items = [];
    const sid = p.schoolId;
    const spec = SCHOOL_SPECIALTIES.find((s) => s.id === sid);
    if (spec) {
      items.push({
        art: SCHOOL_ICON[sid] ? SCHOOL_ICON[sid]() : ICO.shield(),
        title: "Zdolno\u015B\u0107 szko\u0142y",
        cap: "raz na walk\u0119",
        tip: `<strong>${esc3(spec.name)}.</strong> ${esc3(spec.body)}${spec.levels ? `<br><span class="fx-sub">${esc3(spec.levels)}</span>` : ""}`
      });
    }
    for (const id of p.schoolTrophies || []) {
      const t = SCHOOL_TROPHIES.find((x) => x.id === id);
      if (!t) continue;
      items.push({
        art: `<img src="./img/trophy-cards/back-${id}.webp" alt="" decoding="async" />`,
        title: `Trofeum: ${esc3(t.name.replace("Szko\u0142a ", ""))}`,
        cap: t.effect.startsWith("Raz") ? "raz na walk\u0119" : "w ka\u017Cdej turze",
        tip: esc3(t.effect)
      });
    }
    for (const id of p.attrTrophies || []) {
      const key = ATTR_TROPHY_ID[id] || id;
      const t = ATTRIBUTE_TROPHIES.find((x) => x.id === key);
      if (!t) continue;
      items.push({
        art: `<img src="./img/trophy-cards/${key}.jpg" alt="" decoding="async" />`,
        title: `Trofeum: ${esc3(t.name)}`,
        cap: t.effect.startsWith("Raz") ? "raz na walk\u0119" : t.effect.startsWith("W ka\u017Cdej") ? "w ka\u017Cdej turze" : "po zdolno\u015Bci",
        tip: esc3(t.effect)
      });
    }
    const el = p.elixirs || 0;
    const elixirCap = Math.min(4, p.attrs?.alchemy || 1);
    items.push({
      art: ICO.elixir(),
      title: el ? pl(el, "eliksir", "eliksiry", "eliksir\xF3w") : "Eliksiry",
      cap: `\u0142\u0105cznie najwy\u017Cej ${elixirCap} w walce`,
      tip: `Wypijasz je przed zagraniem kart. W ca\u0142ej walce zu\u017Cyjesz najwy\u017Cej tyle eliksir\xF3w, ile pokazuje tor alchemii (${elixirCap}; na poziomie V nadal 4). Liczba kart eliksir\xF3w w r\u0119ce: ${el || "sprawd\u017A przy planszetce"}.`,
      dim: !el
    });
    items.push({
      art: trailIco || ICO.wild(),
      title: hasTrail ? "\u017Beton tropu" : "Brak tropu",
      cap: hasTrail ? "zaczynasz Ty" : "zaczyna potw\xF3r",
      tip: hasTrail ? `Masz trop terenu \u201E${esc3(terrainLabel)}\u201D \u2014 pierwsz\u0105 tur\u0119 walki masz Ty.` : `Bez \u017Cetonu tropu tego terenu (${esc3(terrainLabel)}) najpierw tura potwora.`,
      dim: !hasTrail
    });
    return items;
  }
  function fightUseHtml(p, ctx2) {
    const items = useItems(p, ctx2);
    return `
    <section class="fx-use" aria-label="Co mo\u017Cesz u\u017Cy\u0107">
      <h3 class="fx-h">Co mo\u017Cesz u\u017Cy\u0107</h3>
      <div class="fx-use__row">${items.map(
      (it, i) => `<button type="button" class="fx-use__i${it.dim ? " is-dim" : ""}" data-fx-tip="${i}" aria-expanded="false">
            <span class="fx-use__art">${it.art}</span>
            <strong>${it.title}</strong><span class="fx-use__cap">${it.cap}</span></button>`
    ).join("")}</div>
      <p class="fx-use__tip" id="fx-tip" hidden></p>
    </section>
    <template id="fx-tips">${items.map((it) => `<i>${it.tip}</i>`).join("")}</template>`;
  }
  function bindFightUse(root2) {
    const tipEl = root2.querySelector("#fx-tip");
    const tips = [...root2.querySelector("#fx-tips")?.content.querySelectorAll("i") || []];
    root2.querySelectorAll("[data-fx-tip]").forEach(
      (b) => b.addEventListener("click", () => {
        const on = b.getAttribute("aria-expanded") === "true";
        root2.querySelectorAll("[data-fx-tip]").forEach((x) => x.setAttribute("aria-expanded", "false"));
        if (on) {
          tipEl.hidden = true;
          return;
        }
        b.setAttribute("aria-expanded", "true");
        tipEl.innerHTML = tips[Number(b.getAttribute("data-fx-tip"))]?.innerHTML || "";
        tipEl.hidden = false;
      })
    );
  }
  function gainTile({ ico, big, cap, done, name }) {
    return `<div class="fx-gain${done === false ? " is-off" : ""}">
    <span class="fx-gain__ico">${ico}</span>
    <strong>${big}</strong>
    <span class="fx-gain__cap">${cap}${name ? ` \xB7 ${esc3(name)}` : ""}</span>
    ${done == null ? "" : `<span class="fx-gain__ok">${done ? "dopisane \u2713" : "cofni\u0119te"}</span>`}
  </div>`;
  }
  function ledgerTilesHtml(l, roster) {
    if (!l) return "";
    const tiles = [];
    if (l.gold) {
      tiles.push(gainTile({ ico: ICO.gold(), big: `+${l.gold.amount} z\u0142ota`, cap: "z banku", done: l.applied, name: roster[l.gold.idx]?.name }));
    }
    if (l.rep) {
      tiles.push(gainTile({ ico: ICO.reputation(), big: `Reputacja ${l.rep.before} \u2192 ${l.rep.after}`, cap: "tor reputacji", done: l.applied, name: roster[l.rep.idx]?.name }));
    }
    if (!tiles.length) return "";
    const won = l.applied && l.rep && l.rep.after >= 4;
    return `<div class="fx-gains">${tiles.join("")}</div>
    ${won ? `<p class="fx-win">4. reputacja \u2014 wygrana! Koniec rozgrywki.</p>` : ""}
    <p class="fx-undo"><button type="button" class="btn btn-secondary" id="ledger-toggle">${l.applied ? "Cofnij" : "Dopisz ponownie"}</button></p>`;
  }
  function fatigueStep(l) {
    if (!l?.rep || !l.applied) return null;
    const n = fatigueForReputation(l.rep.after);
    if (!n) return null;
    return { id: "fatigue", ico: ICO.fatigue(), text: `Zm\u0119czenie: usu\u0144 z gry ${pl(n, "kart\u0119", "karty", "kart")} akcji.` };
  }
  function stepsHtml(steps, done = {}) {
    return `<ol class="fx-steps">${steps.map(
      (s) => `<li class="fx-step${done[s.id] ? " is-done" : ""}">
        <label><input type="checkbox" data-fx-step="${s.id}"${done[s.id] ? " checked" : ""} />
        <span class="fx-step__ico">${s.ico}</span><span class="fx-step__txt">${s.text}</span></label></li>`
    ).join("")}</ol>`;
  }
  function bindSteps(root2, doneObj, save) {
    root2.querySelectorAll("[data-fx-step]").forEach(
      (cb) => cb.addEventListener("change", () => {
        doneObj[cb.getAttribute("data-fx-step")] = cb.checked;
        cb.closest(".fx-step")?.classList.toggle("is-done", cb.checked);
        save();
      })
    );
  }
  function sectionHtml(title, inner) {
    return `<section class="fx-sec"><h3 class="fx-h">${title}</h3>${inner}</section>`;
  }
  function monsterResultHtml(plan, { roster, locName, terrainIco: terrainIco2, spawnPickerHtml, spawnReady, exception45 }) {
    const done = plan.done = plan.done || {};
    const steps = [];
    if (plan.kind === "defeat") {
      steps.push({ id: "tok", ico: ICO.monster(), text: `Zdejmij \u017Ceton potwora z pola <strong>${esc3(locName)}</strong> i od\u0142\xF3\u017C do pude\u0142ka.` });
      if (!plan.solo) steps.push({ id: "card", ico: ICO.trophy(), text: "Odwr\xF3\u0107 kart\u0119 potwora, przeczytaj opis i wsu\u0144 pod planszetk\u0119 jako trofeum." });
      else steps.push({ id: "card", ico: ICO.trophy(), text: "We\u017A trofeum (solo)." });
      steps.push({ id: "area", ico: terrainIco2, text: "Jego \u017Ceton obszaru, tropy i zadania tropienia wracaj\u0105 zakryte do stos\xF3w \u2014 przetasuj je." });
    } else if (plan.kind === "drive") {
      steps.push({ id: "tok", ico: ICO.monster(), text: `Zdejmij \u017Ceton z pola <strong>${esc3(locName)}</strong> na stos odp\u0119dzonych.` });
      steps.push({ id: "card", ico: ICO.discard(), text: "Kart\u0119 potwora po\u0142\xF3\u017C na wsp\xF3lny stos odrzuconych potwor\xF3w." });
      steps.push({ id: "cost0", ico: ICO.cardBlue(), text: "We\u017A 1 kart\u0119 kosztu 0 z puli na sw\xF3j stos odrzuconych." });
    } else {
      steps.push({ id: "stay", ico: ICO.monster(), text: `Potw\xF3r zostaje na polu <strong>${esc3(locName)}</strong> z pe\u0142n\u0105 tali\u0105 walki.` });
      steps.push({ id: "trail", ico: terrainIco2, text: `We\u017A \u017Ceton tropu terenu \u201E${esc3(plan.terrainLabel || "")}\u201D, je\u015Bli go nie masz.` });
      steps.push({ id: "cost0", ico: ICO.cardBlue(), text: "We\u017A 1 kart\u0119 kosztu 0 na sw\xF3j stos odrzuconych." });
      steps.push({ id: "p3", ico: ICO.hand(), text: "W fazie III dobierzesz tylko do 2 kart (zamiast 3)." });
    }
    const fat = fatigueStep(plan.ledger);
    if (fat) steps.push(fat);
    if (!plan.won) steps.push({ id: "after", ico: ICO.shield(), text: "Przetasuj karty walki potwor\xF3w; talia + odrzucone + <strong>r\u0119ka</strong> = nowa talia akcji; tarcza = obrona." });
    const tone = plan.kind === "loss" ? "bad" : plan.kind === "drive" ? "mid" : "good";
    const gains = ledgerTilesHtml(plan.ledger, roster);
    const spawn = plan.needsSpawn ? sectionHtml(
      "Nowy potw\xF3r",
      `<div class="fx-spawn">
          <div class="fx-spawn__lv"><span>poziom</span><b>${esc3(plan.spawnLevel)}</b></div>
          <div class="fx-spawn__ter"><span class="fx-spawn__ico">${terrainIco2}</span><span>${esc3(plan.terrainLabel || "")}</span></div>
          <div class="fx-spawn__pick">${spawnPickerHtml}</div>
        </div>
        <p class="fx-line">Dobierz \u017Ceton obszaru tego terenu i wpisz jego numer. Pusty stos \u2192 nowy z odp\u0119dzonych.${exception45 ? " Dodatkowy \u017Ceton I z boku planszy wchodzi zamiast poziomu II \u2014 we\u017A go ze stosu obok planszy." : ""}</p>
        <p class="fx-line">${!spawnReady ? "Wpisz numer, \u017Ceby przej\u015B\u0107 dalej. " : ""}<button type="button" class="fx-skip" data-fx-skip>Pomi\u0144 nowego potwora</button></p>`
    ) : "";
    return `
    <div class="fx-result fx-result--${tone}">
      ${gains ? sectionHtml("Zyski", gains) : ""}
      ${sectionHtml("Co zrobi\u0107 na planszy", stepsHtml(steps, done))}
      ${spawn}
    </div>`;
  }
  function witcherResultHtml(plan, { roster, oppSchoolName }) {
    const done = plan.done = plan.done || {};
    const win = plan.kind === "win";
    const steps = [];
    if (win) {
      if (plan.trophy === "duplicate") {
        steps.push({ id: "tro", ico: ICO.trophy(), text: `Trofeum \u201E<strong>${esc3(oppSchoolName)}</strong>\u201D ju\u017C masz \u2014 nie bierzesz drugiego, bez reputacji i zm\u0119czenia.` });
      } else {
        steps.push({ id: "tro", ico: ICO.trophy(), text: `We\u017A trofeum: <strong>${esc3(oppSchoolName)}</strong>, przeczytaj je g\u0142o\u015Bno i wsu\u0144 pod g\xF3rn\u0105 kraw\u0119d\u017A planszetki.` });
      }
      steps.push({ id: "def", ico: ICO.cardBlue(), text: `${esc3(plan.loserName)} (obro\u0144ca): karta kosztu 0, przetasuj tali\u0119 akcji i dobierz 3 karty.` });
    } else {
      steps.push({ id: "win", ico: ICO.hand(), text: `${esc3(plan.winnerName)} (obro\u0144ca): przetasuj tali\u0119 akcji i dobierz 4 karty.` });
      steps.push({ id: "los", ico: ICO.cardBlue(), text: `${esc3(plan.loserName)} (atakuj\u0105cy): we\u017A kart\u0119 kosztu 0; w fazie III dobierzesz tylko do 2 kart.` });
    }
    const fat = fatigueStep(plan.ledger);
    if (fat) steps.push(fat);
    if ((roster || []).length > 2) steps.push({ id: "bets", ico: ICO.gold(), text: "Zak\u0142ady (je\u015Bli by\u0142y): kto postawi\u0142 na przegranego, traci \u017Ceton; kto trafi\u0142, dostaje tyle z\u0142ota co zwyci\u0119zca." });
    steps.push({ id: "both", ico: ICO.shield(), text: "Obaj: tarcza = obrona, wszystkie karty akcji w jedn\u0105 now\u0105 tali\u0119. Na polu zostaje \u017Ceton zamkni\u0119tej karczmy." });
    const gains = ledgerTilesHtml(plan.ledger, roster);
    return `
    <div class="fx-result fx-result--${win ? "good" : "mid"}">
      <p class="fx-line"><strong>${esc3(plan.winnerName)} wygrywa jako ${win ? "atakuj\u0105cy" : "obro\u0144ca"}.</strong></p>
      ${gains ? sectionHtml("Zyski", gains) : ""}
      ${sectionHtml("Co zrobi\u0107", stepsHtml(steps, done))}
    </div>`;
  }

  // js/views/phase3.js
  var CARD = "./img/cards/action/";
  var POOL = ["koszt-0-1", "koszt-0-2", "koszt-1-1", "koszt-2-1", "koszt-2-2", "koszt-0-3"].map((n) => `${CARD}by-cost/${n}.png`);
  var SCHOOL_FACES2 = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `${CARD}niedzwiedz/card-0${n}.png`) };
  var SCHOOL_BACKS2 = { niedzwiedz: `${CARD}niedzwiedz-back.png` };
  var POOL_MOD = [1, 1, 0, 0, 0, -1];
  function kartWord(n) {
    const m10 = n % 10, m100 = n % 100;
    if (n === 1) return "kart\u0119";
    if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return "karty";
    return "kart";
  }
  var plKart = (n) => `${n} ${kartWord(n)}`;
  var BUY = { place: null, cost: null };
  var medal2 = (id) => `./img/schools/${id}.webp?v=11`;
  function faces(sid, n) {
    const src = SCHOOL_FACES2[sid] || POOL;
    return Array.from({ length: n }, (_, i) => src[i % src.length]);
  }
  var back = (sid) => SCHOOL_BACKS2[sid] || `${CARD}common-back.png`;
  function fan(list, extraCls = "") {
    const n = list.length;
    return `<span class="p3v-fan ${extraCls}" style="--n:${n}">${list.map((f, i) => `<img style="--i:${i};--d:${i * 0.12}s" src="${f}" alt="" />`).join("")}</span>`;
  }
  function pile(src, count, label) {
    const layers = Math.max(1, Math.min(5, count));
    return `<span class="p3v-pile"><span class="p3v-pile__cards">${Array.from({ length: layers }, (_, i) => `<img style="--i:${i}" src="${src}" alt="" />`).join("")}</span><b class="p3v-pile__n">${label}</b></span>`;
  }
  function bar(step) {
    const names = ["Odrzu\u0107", "Dobierz", "Kup"];
    return `<ol class="p3v-bar">${names.map((n, i) => `<li class="${i + 1 < step ? "is-done" : i + 1 === step ? "is-cur" : ""}"><span>${i + 1 < step ? "\u2713" : i + 1}</span>${n}</li>`).join("")}</ol>`;
  }
  var exampleNote = `<p class="p3v-note">Obrazki kart to przyk\u0142ady \u2014 Twoje karty wygl\u0105daj\u0105 inaczej.</p>`;
  function renderPhase3(ctx2) {
    const { screen, p, solo, turnShell: turnShell3, addTurnButtons: addTurnButtons3, setTurn: setTurn3, saveState: saveState5, render: render5, appEl: appEl5 } = ctx2;
    const sid = p.schoolId;
    const cards = p.cards || 0;
    const target = p.phase3Target || 3;
    const rules = moreHtml("Zasady fazy III", phase3(solo));
    if (screen === "phase3") {
      const drop = Math.max(0, cards - 3);
      turnShell3(
        "Faza III \u2014 dob\xF3r i zakup",
        `<div class="p3v">${bar(1)}
        <div class="p3v-stage">
          <div class="p3v-big">${drop ? `Odrzu\u0107 <b>${drop}</b>` : `Nic nie odrzucasz`}<small>${drop ? `Na r\u0119ce zostaj\u0105 3 z ${plKart(cards)}` : `Masz ${plKart(cards)} \u2014 limit 3 nie jest przekroczony`}</small></div>
          <div class="p3v-row">
            ${cards ? fan(faces(sid, Math.min(cards, 7))) : `<span class="p3v-empty">Pusta r\u0119ka</span>`}
            ${drop ? `<span class="p3v-arrow">\u2192</span>${pile(`${CARD}common-back.png`, drop, `+${drop}`)}` : ""}
          </div>
          <p class="p3v-sub">Mo\u017Cesz odrzuci\u0107 te\u017C wi\u0119cej ni\u017C trzeba.</p>
          ${exampleNote}
        </div>${rules}</div>`
      );
      addTurnButtons3([
        {
          id: "p3-next",
          label: drop ? "Odrzuci\u0142em \u2192 Dobierz" : "Dalej \u2192 Dobierz",
          primary: true,
          onClick: () => {
            p.cards = Math.min(cards, 3);
            saveState5();
            setTurn3("III", "phase3-draw");
          }
        }
      ]);
      return;
    }
    if (screen === "phase3-draw") {
      const have = Math.min(cards, 3);
      const draw = Math.max(0, target - have);
      turnShell3(
        "Faza III \u2014 dob\xF3r i zakup",
        `<div class="p3v">${bar(2)}
        <div class="p3v-stage">
          <div class="p3v-big">${draw ? `Dobierz <b>${draw}</b>` : `Nic nie dobierasz`}<small>${draw ? `Z w\u0142asnej talii do ${target} na r\u0119ce${target === 2 ? " (przegrana walka)" : ""}` : `Masz ju\u017C ${plKart(have)} \u2014 wystarczy`}</small></div>
          <div class="p3v-row">
            ${pile(back(sid), 5, "talia")}
            <span class="p3v-arrow">\u2192</span>
            ${fan(faces(sid, Math.max(have, 1) + draw).slice(0, have + draw), "p3v-fan--draw")}
          </div>
          <p class="p3v-sub">Talia pusta? Potasuj odrzucone karty i dobieraj dalej.</p>
          ${exampleNote}
        </div>${rules}</div>`
      );
      appEl5.querySelectorAll(".p3v-fan--draw img").forEach((im, i) => {
        if (i < have) im.classList.add("is-held");
      });
      addTurnButtons3([
        {
          id: "p3-drew",
          label: draw ? "Dobra\u0142em \u2192 Kup" : "Dalej \u2192 Kup",
          primary: true,
          onClick: () => {
            p.cards = Math.max(have, target);
            BUY.place = null;
            BUY.cost = null;
            saveState5();
            setTurn3("III", "phase3-buy");
          }
        },
        { id: "p3-back", label: "Wstecz", onClick: () => setTurn3("III", "phase3") }
      ]);
      return;
    }
    if (screen === "phase3-buy") {
      const mod = BUY.place == null ? 0 : POOL_MOD[BUY.place];
      const pay = BUY.cost == null || BUY.place == null ? null : Math.max(0, BUY.cost + mod);
      const ok = pay != null && pay <= cards;
      const mark = (m) => m > 0 ? `<b class="is-plus">+1</b>` : m < 0 ? `<b class="is-minus">\u22121</b>` : "";
      let info;
      if (BUY.place == null) info = `<div class="p3v-big">Kt\xF3r\u0105 kart\u0119 kupujesz?<small>Dotknij miejsca w puli</small></div>`;
      else if (BUY.cost == null) info = `<div class="p3v-big">Jaki koszt jest na karcie?<small>Wybierz koszt wydrukowany na karcie${mod ? ` (pole ${mod > 0 ? "+1" : "\u22121"} zmieni go)` : ""}</small></div>`;
      else if (!ok) info = `<div class="p3v-big is-bad">Brakuje kart<small>Koszt ${pay}, a masz ${cards} \u2014 wybierz ta\u0144sz\u0105</small></div>`;
      else info = `<div class="p3v-big">${pay ? `Odrzu\u0107 <b>${pay}</b>` : `Za darmo`}<small>${pay ? `${kartWord(pay)} z r\u0119ki` : "nic nie odrzucasz"} \xB7 na r\u0119ce zostanie ${plKart(cards - pay + 1)}</small></div>`;
      const costs = [0, 1, 2, 3, 4];
      turnShell3(
        "Faza III \u2014 dob\xF3r i zakup",
        `<div class="p3v">${bar(3)}
        <div class="p3v-stage p3v-stage--buy">
          ${info}
          <div class="p3v-pool">
            <span class="p3v-pool__deck">${pile(`${CARD}common-back.png`, 4, "talia")}</span>
            ${POOL.map(
          (f, i) => `<button type="button" class="p3v-slot ${BUY.place === i ? "is-sel" : ""}" data-place="${i}"><img src="${f}" alt="Pole ${i + 1}" />${mark(POOL_MOD[i])}</button>`
        ).join("")}
          </div>
          <div class="p3v-costs" role="group" aria-label="Koszt na karcie">
            <span>Koszt na karcie</span>
            ${costs.map((c) => `<button type="button" class="p3v-cost ${BUY.cost === c ? "is-sel" : ""}" data-cost="${c}">${c}</button>`).join("")}
          </div>
          ${ok && pay ? `<div class="p3v-row p3v-row--pay">${fan(faces(sid, Math.min(pay, 5)), "p3v-fan--pay")}<span class="p3v-arrow">\u2192</span>${pile(`${CARD}common-back.png`, pay, `\u2212${pay}`)}</div>` : ""}
          ${exampleNote}
        </div>${rules}</div>`
      );
      appEl5.querySelectorAll("[data-place]").forEach(
        (b) => b.addEventListener("click", () => {
          BUY.place = Number(b.getAttribute("data-place"));
          render5();
        })
      );
      appEl5.querySelectorAll("[data-cost]").forEach(
        (b) => b.addEventListener("click", () => {
          BUY.cost = Number(b.getAttribute("data-cost"));
          render5();
        })
      );
      addTurnButtons3([
        {
          id: "p3-bought",
          label: ok ? `Kupi\u0142em${pay ? ` (odrzu\u0107 ${pay})` : ""}` : "Kupi\u0142em",
          primary: true,
          onClick: () => {
            if (!ok) return;
            p.cards = cards - pay + 1;
            BUY.place = null;
            BUY.cost = null;
            saveState5();
            setTurn3("III", "turn-summary");
          }
        },
        { id: "p3-nobuy", label: "Nie sta\u0107 mnie na \u017Cadn\u0105", onClick: () => setTurn3("III", "turn-summary") },
        { id: "p3-back", label: "Wstecz", onClick: () => setTurn3("III", "phase3-draw") }
      ]);
      const main = appEl5.querySelector('[data-act="p3-bought"]');
      if (main && !ok) main.disabled = true;
    }
  }
  var ATTR_LABEL = Object.fromEntries(ATTR_KEYS.map((a) => [a.id, a.label]));
  function snapshotPlayer(p) {
    return {
      gold: p.gold ?? 0,
      cards: p.cards ?? 0,
      elixirs: p.elixirs ?? 0,
      reputation: p.reputation ?? 0,
      locationId: p.locationId || null,
      attrs: { ...p.attrs || {} },
      quests: (p.quests || []).length,
      trails: Object.fromEntries(Object.entries(p.trails || {}).map(([k, v]) => [k, v ? 1 : 0])),
      trophies: Array.isArray(p.trophies) ? p.trophies.length : p.trophies || 0
    };
  }
  var ROMAN_LV = ["", "I", "II", "III", "IV", "V"];
  var ART = "./img/actions/";
  var REP_TOKENS = ["wilk", "gryf", "niedzwiedz", "kot", "zmija"];
  function tile(icon, label, a, b, cls = "", fmt = (n) => n) {
    const d = typeof a === "number" && typeof b === "number" ? b - a : 0;
    const delta = d ? `<small class="p3s-d ${d > 0 ? "is-up" : "is-down"}">${d > 0 ? "+" : "\u2212"}${Math.abs(d)}</small>` : "";
    return `<li class="p3s-tile ${cls}"><span class="p3s-ico">${icon}</span><span class="p3s-txt"><span class="p3s-lab">${label}</span><span class="p3s-ch"><i>${fmt(a)}</i><em>\u2192</em><b>${fmt(b)}</b>${delta}</span></span></li>`;
  }
  var img = (src) => `<img src="${src}" alt="" />`;
  function figureHtml(schoolId) {
    const col = SCHOOL_COLOR[schoolId] || "#b8923e";
    return `<svg class="p3s-fig" viewBox="-3.7 -6.9 7.4 9.7" aria-hidden="true" focusable="false">${pawnBaseSvg(col, 3)}${pawnFigureSvg(schoolId, 3)}</svg>`;
  }
  function renderTurnSummary(ctx2) {
    const { p, solo, state: state5, schoolById: schoolById5, escapeHtml: escapeHtml7, turnShell: turnShell3, addTurnButtons: addTurnButtons3, setTurn: setTurn3, nextPlayer: nextPlayer3, ICO: ICO2 } = ctx2;
    const start = p.turnStart || snapshotPlayer(p);
    const now = snapshotPlayer(p);
    const tiles = [];
    const sid = p.schoolId;
    if (now.gold !== start.gold) tiles.push(tile(img("./img/gold/coin-gold.png"), "Z\u0142oto", start.gold, now.gold));
    if (now.cards !== start.cards) tiles.push(tile(img(`${CARD}common-back.png`), "Karty", start.cards, now.cards, "is-card"));
    if (now.elixirs !== start.elixirs) tiles.push(tile(img("./img/cards/elixir-back.webp"), "Eliksiry", start.elixirs, now.elixirs, "is-card"));
    if (now.reputation !== start.reputation) {
      const rep = REP_TOKENS.includes(sid) ? img(`./img/tokens/reputation/${sid}.png`) : ICO2 && ICO2.reputation ? ICO2.reputation() : "\u2605";
      tiles.push(tile(rep, "Reputacja", start.reputation, now.reputation));
    }
    for (const k of ["attack", "defense", "alchemy", "specialty"]) {
      if (now.attrs[k] !== (start.attrs[k] ?? now.attrs[k])) tiles.push(tile(img(`${ART}attr-${k}.png`), ATTR_LABEL[k] || k, start.attrs[k], now.attrs[k], "is-art"));
    }
    if (now.attrs.level !== (start.attrs.level ?? now.attrs.level)) {
      tiles.push(tile(`<span class="p3s-lvl">${ROMAN_LV[now.attrs.level] || now.attrs.level}</span>`, "Poziom", start.attrs.level, now.attrs.level, "", (n) => ROMAN_LV[n] || n));
    }
    if (now.quests !== start.quests) tiles.push(tile(img(`${ART}quest-mark.png`), "Zadania", start.quests, now.quests, "is-art"));
    const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    if (sum(now.trails) !== sum(start.trails || {})) tiles.push(tile(ICO2 && ICO2.wild ? ICO2.wild() : "\u{1F463}", "Tropy", sum(start.trails || {}), sum(now.trails)));
    if (now.trophies !== start.trophies) tiles.push(tile(img("./img/cards/trophy-back.webp"), "Trofea", start.trophies, now.trophies, "is-card"));
    const from = start.locationId ? locById(start.locationId) : null;
    const to = now.locationId ? locById(now.locationId) : null;
    const fig = figureHtml(sid);
    const route = to && from && from.id !== to.id ? `<div class="p3s-route"><span class="p3s-chip">${escapeHtml7(from.name)}</span><i class="p3s-line"></i>${fig}<i class="p3s-line p3s-line--s"></i><span class="p3s-chip is-end">${escapeHtml7(to.name)}</span></div>` : to ? `<div class="p3s-route">${fig}<span class="p3s-chip is-end">Zosta\u0142e\u015B: ${escapeHtml7(to.name)}</span></div>` : "";
    const school = schoolById5(sid);
    const nextIdx = (state5.activeIndex + 1) % state5.players;
    const nxt = state5.roster[nextIdx];
    const turnNo = state5.turnNumber || 1;
    const nextLabel = solo ? `Tura ${turnNo + 1}` : `Tura: ${nxt ? escapeHtml7(nxt.name) : `Gracz ${nextIdx + 1}`}`;
    turnShell3(
      "Podsumowanie tury",
      `<div class="p3s" data-n="${tiles.length}">
      <header class="p3s-who"><img src="${medal2(sid)}" alt="" /><span class="p3s-name"><strong>${escapeHtml7(p.name)}</strong><small>${school.name}${solo ? ` \xB7 tura ${turnNo}` : ""}</small></span><span class="p3s-kick">Koniec tury</span></header>
      <div class="p3s-mid">${tiles.length ? `<ul class="p3s-tiles">${tiles.join("")}</ul>` : `<p class="p3s-none">W tej turze nic si\u0119 nie zmieni\u0142o.</p>`}</div>
      <footer class="p3s-foot">
        ${route}
        ${solo ? "" : `<div class="p3s-next">${nxt ? `<img src="${medal2(nxt.schoolId)}" alt="" />` : ""}<span>Nast\u0119pny gracz<strong>${nxt ? escapeHtml7(nxt.name) : ""}</strong></span></div>`}
      </footer>
    </div>`
    );
    addTurnButtons3([
      { id: "next", label: nextLabel, primary: true, onClick: () => nextPlayer3() },
      { id: "fix", label: "Popraw", onClick: () => setTurn3("III", "turn-fix") },
      { id: "back-p3", label: "Wstecz", onClick: () => setTurn3("III", "phase3-buy") }
    ]);
  }

  // js/dice-poker.js
  var HANDS = [
    { id: "none", name: "Brak uk\u0142adu" },
    { id: "pair", name: "Para" },
    { id: "twoPairs", name: "Dwie pary" },
    { id: "three", name: "Tr\xF3jka" },
    { id: "smallStraight", name: "Ma\u0142y strit" },
    { id: "bigStraight", name: "Du\u017Cy strit" },
    { id: "full", name: "Full" },
    { id: "four", name: "Kareta" },
    { id: "poker", name: "Poker" }
  ];
  var SOLO_REWARD = { none: 0, pair: 0, twoPairs: 1, three: 2, smallStraight: 3, bigStraight: 3, full: 4, four: 5, poker: 6 };
  function evaluateHand(dice) {
    if (!Array.isArray(dice) || dice.length !== 5) throw new Error("Potrzeba 5 ko\u015Bci");
    const counts = /* @__PURE__ */ new Map();
    for (const d of dice) counts.set(d, (counts.get(d) || 0) + 1);
    const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
    const sorted = [...dice].sort((a, b) => a - b).join("");
    const shape = groups.map((g) => g[1]).join("");
    let id = "none";
    if (shape === "5") id = "poker";
    else if (shape === "41") id = "four";
    else if (shape === "32") id = "full";
    else if (sorted === "23456") id = "bigStraight";
    else if (sorted === "12345") id = "smallStraight";
    else if (shape === "311") id = "three";
    else if (shape === "221") id = "twoPairs";
    else if (shape === "2111") id = "pair";
    const rank = HANDS.findIndex((h) => h.id === id);
    let faces2 = groups.map((g) => g[0]);
    if (id === "none") faces2 = [...dice].sort((a, b) => b - a);
    return { id, rank, name: HANDS[rank].name, key: [rank, ...faces2] };
  }
  function compareHands(a, b) {
    const ka = a.key, kb = b.key;
    for (let i = 0; i < Math.max(ka.length, kb.length); i++) {
      const d = (ka[i] || 0) - (kb[i] || 0);
      if (d) return d;
    }
    return 0;
  }
  function duelWinner(activeDice, inactiveDice) {
    const c = compareHands(evaluateHand(activeDice), evaluateHand(inactiveDice));
    return c >= 0 ? "active" : "inactive";
  }
  function rollDice(n = 5, rng = Math.random) {
    return Array.from({ length: n }, () => 1 + Math.floor(rng() * 6));
  }
  function rerollDice(dice, mask, rng = Math.random) {
    return dice.map((d, i) => mask[i] ? 1 + Math.floor(rng() * 6) : d);
  }
  var keyValue = (key) => key.reduce((acc, v, i) => acc + v * 7 ** (5 - i), 0);
  var _cdf = null;
  function cdf() {
    if (_cdf) return _cdf;
    const vals = [];
    for (let n = 0; n < 7776; n++) {
      const d = [0, 1, 2, 3, 4].map((i) => 1 + Math.floor(n / 6 ** i) % 6);
      vals.push(keyValue(evaluateHand(d).key));
    }
    vals.sort((a, b) => a - b);
    _cdf = vals;
    return vals;
  }
  function percentile(v) {
    const a = cdf();
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const m = lo + hi >> 1;
      if (a[m] <= v) lo = m + 1;
      else hi = m;
    }
    return lo / a.length;
  }
  function botChooseReroll(dice) {
    let best = { score: -1, mask: [false, false, false, false, false], rerolls: 0 };
    for (let m = 0; m < 32; m++) {
      const mask = [0, 1, 2, 3, 4].map((i) => !!(m & 1 << i));
      const idx = mask.map((x, i) => x ? i : -1).filter((i) => i >= 0);
      const total = 6 ** idx.length;
      let sum = 0;
      for (let n = 0; n < total; n++) {
        const d = [...dice];
        idx.forEach((di, j) => {
          d[di] = 1 + Math.floor(n / 6 ** j) % 6;
        });
        sum += percentile(keyValue(evaluateHand(d).key));
      }
      const score = sum / total;
      if (score > best.score + 1e-9 || Math.abs(score - best.score) < 1e-9 && idx.length < best.rerolls) {
        best = { score, mask, rerolls: idx.length };
      }
    }
    return best.mask;
  }
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI"];
  var roman = (n) => ROMAN[n] || String(n);
  var pipSum = (dice) => dice.reduce((a, b) => a + b, 0);
  var ladderStep = (hand) => hand.rank;
  function handDetail(hand) {
    const f = hand.key.slice(1);
    switch (hand.id) {
      case "pair":
      case "three":
      case "four":
      case "poker":
        return roman(f[0]);
      case "twoPairs":
        return `${roman(f[0])} i ${roman(f[1])}`;
      case "full":
        return `${roman(f[0])} na ${roman(f[1])}`;
      case "none":
        return `najwy\u017Csza ${roman(f[0])}`;
      default:
        return "";
    }
  }
  function explainDuel(activeDice, inactiveDice, names = { active: "aktywny", inactive: "nieaktywny" }) {
    const a = evaluateHand(activeDice), b = evaluateHand(inactiveDice);
    const c = compareHands(a, b);
    if (c === 0) return "Pe\u0142ny remis uk\u0142ad\xF3w \u2014 wygrywa gracz aktywny.";
    const [w, l] = c > 0 ? [a, b] : [b, a];
    if (a.rank !== b.rank) return `\u201E${w.name}\u201D jest wy\u017Cszym uk\u0142adem ni\u017C \u201E${l.name}\u201D.`;
    for (let i = 1; i < w.key.length; i++) {
      if (w.key[i] !== l.key[i]) {
        const kind = i === 1 ? "wy\u017Csza warto\u015B\u0107 uk\u0142adu" : "wy\u017Csza ko\u015B\u0107 dodatkowa";
        return `Ten sam uk\u0142ad \u201E${w.name}\u201D \u2014 decyduje ${kind}: ${roman(w.key[i])} przeciw ${roman(l.key[i])}.`;
      }
    }
    return "";
  }

  // js/views/poker.js
  var ctx = {};
  function registerPokerContext(c) {
    ctx = c;
  }
  var S = null;
  var series = { you: 0, bot: 0, rounds: 0, best: null };
  var timer = 0;
  var NO_MASK = () => [false, false, false, false, false];
  var esc4 = (s) => esc(s);
  var zlotych = (n) => `${n} ${n === 1 ? "z\u0142oto" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "z\u0142ota" : "z\u0142otych"}`;
  var root = null;
  function overlay(inner) {
    if (!root || !root.isConnected) {
      root = document.createElement("div");
      root.id = "pk-root";
      document.body.appendChild(root);
    }
    root.innerHTML = `<div class="pk-overlay" role="dialog" aria-label="Ko\u015Bciany poker"><button type="button" class="pk-close" id="pk-close" aria-label="Wr\xF3\u0107 do tury">\u2715</button>${inner}</div>`;
    document.body.classList.add("pk-open");
    root.querySelector("#pk-close").addEventListener("click", () => leave());
    return root;
  }
  function closePokerOverlay() {
    clearTimeout(timer);
    root?.remove();
    root = null;
    document.body.classList.remove("pk-open");
  }
  function pokerOptions() {
    const { state: state5, activePlayer: activePlayer4, isSolo: isSolo5 } = ctx;
    const p = activePlayer4();
    const log = state5.pokerLog || [];
    const loc = p?.locationId ? locById(p.locationId) : null;
    const gold = p?.gold || 0;
    const opts = [];
    if (isSolo5()) {
      if (loc?.actionKey === "dicePoker") {
        const used = log.includes("solo");
        opts.push({ mode: "solo", title: "Poker z miejscowymi", cap: used ? "Ju\u017C dzi\u015B gra\u0142e\u015B" : gold < 1 ? "Brak z\u0142ota (potrzeba 1)" : "Wp\u0142acasz 1, nagroda z tabeli", disabled: used || gold < 1 });
      }
    } else {
      if (loc?.actionKey === "dicePoker") {
        const used = log.includes("locals:" + loc.id);
        opts.push({ mode: "locals", title: "Miejscowi", cap: used ? "Ju\u017C dzi\u015B gra\u0142e\u015B" : gold < 1 ? "Brak z\u0142ota (potrzeba 1)" : "Wp\u0142acasz 1, bank dok\u0142ada 2", disabled: used || gold < 1 });
      }
      state5.roster.forEach((r, i) => {
        if (!r || r === p || !p?.locationId || r.locationId !== p.locationId) return;
        const used = log.includes("w:" + i);
        const poor = gold < 1 || (r.gold || 0) < 1;
        opts.push({ mode: "witcher", opp: i, title: r.name, cap: used ? "Ju\u017C dzi\u015B gra\u0142e\u015B" : poor ? "Kto\u015B nie ma z\u0142ota" : "Ka\u017Cdy 1 + 1 z banku", disabled: used || poor });
      });
    }
    opts.push({ mode: "practice", title: "Trening z botem", cap: "Bez z\u0142ota, do wy\u0107wiczenia", disabled: false });
    return opts;
  }
  function logKey() {
    const loc = ctx.activePlayer()?.locationId;
    if (S.mode === "solo") return "solo";
    if (S.mode === "locals") return "locals:" + loc;
    if (S.mode === "witcher") return "w:" + S.opp;
    return null;
  }
  function startSession(mode, opp) {
    clearTimeout(timer);
    S = { player: ctx.state.activeIndex, mode, opp: opp ?? null, stage: "ready", a: null, b: null, mask: NO_MASK(), fresh: NO_MASK(), token: Math.random(), result: null };
  }
  function oppIsBot() {
    return S.mode === "locals" || S.mode === "practice";
  }
  function oppName() {
    const { state: state5 } = ctx;
    if (S.mode === "locals") return "Miejscowi";
    if (S.mode === "practice") return "Bot";
    return state5.roster[S.opp]?.name || "Rywal";
  }
  function doRoll() {
    S.a = rollDice();
    S.fresh = [true, true, true, true, true];
    S.freshWho = "both";
    if (S.mode === "solo") {
      S.stage = "active";
    } else {
      S.b = rollDice();
      S.stage = "opp";
    }
    S.mask = NO_MASK();
    next();
  }
  function finishReroll(side) {
    const mask = S.mask;
    if (side === "a") S.a = rerollDice(S.a, mask);
    else S.b = rerollDice(S.b, mask);
    S.fresh = [...mask];
    S.freshWho = side;
    S.mask = NO_MASK();
    if (side === "b") S.stage = "active";
    else finish();
    next();
  }
  function finish() {
    const { state: state5 } = ctx;
    S.stage = "result";
    const ha = evaluateHand(S.a);
    const res = { ha, hb: S.b ? evaluateHand(S.b) : null, changes: [], applied: false };
    const aIdx = state5.activeIndex;
    if (S.mode === "solo") {
      res.reward = SOLO_REWARD[ha.id];
      res.changes.push({ idx: aIdx, delta: res.reward - 1 });
    } else {
      res.winner = duelWinner(S.a, S.b);
      res.tie = compareHands(ha, res.hb) === 0;
      if (S.mode === "witcher") {
        const w = res.winner === "active" ? aIdx : S.opp;
        const l = res.winner === "active" ? S.opp : aIdx;
        res.changes.push({ idx: w, delta: 2 }, { idx: l, delta: -1 });
      } else if (S.mode === "locals") {
        res.changes.push({ idx: aIdx, delta: res.winner === "active" ? 2 : -1 });
      }
    }
    S.result = res;
    if (S.mode === "practice") {
      series.rounds++;
      if (res.winner === "active") series.you++;
      else series.bot++;
      if (!series.best || compareHands(ha, series.best) > 0) series.best = ha;
    }
    if (S.mode === "witcher") {
      const me = ctx.activePlayer();
      if (me) me.pokerWithTurn = [.../* @__PURE__ */ new Set([...me.pokerWithTurn || [], S.opp])];
    }
    applyLedger(true);
    const k = logKey();
    if (k) {
      state5.pokerLog = state5.pokerLog || [];
      if (!state5.pokerLog.includes(k)) state5.pokerLog.push(k);
    }
  }
  function applyLedger(on) {
    const { state: state5, saveState: saveState5 } = ctx;
    const r = S.result;
    if (!r || r.applied === on) return;
    for (const c of r.changes) {
      const rp = state5.roster[c.idx];
      if (!rp) continue;
      rp.gold = Math.max(0, (rp.gold || 0) + (on ? c.delta : -c.delta));
    }
    r.applied = on;
    saveState5();
  }
  function next() {
    ctx.render();
  }
  function diceRow(dice, { who, pick, show } = {}) {
    return `<div class="pk-dice">${dice.map(
      (d, i) => `<button type="button" class="pk-die ${S.fresh[i] && (S.freshWho === "both" || S.freshWho === who) ? "is-new" : ""} ${(pick || show) && S.mask[i] ? "is-picked" : ""}" data-die="${i}" ${pick ? "" : "disabled"} aria-label="Ko\u015B\u0107 ${d}${pick && S.mask[i] ? ", do przerzutu" : ""}" style="--i:${i}">${dieFaceSvgHtml(d)}${(pick || show) && S.mask[i] ? '<span class="pk-die-tag">\u21BB</span>' : ""}</button>`
    ).join("")}</div>`;
  }
  function handBadge(h, dice) {
    const detail = handDetail(h);
    const step = ladderStep(h);
    const bars = Array.from({ length: 8 }, (_, i) => `<i class="${i < step ? "on" : ""}"></i>`).join("");
    return `<span class="pk-hand pk-hand--${h.id}" title="Uk\u0142ad ${step} z 8. Suma oczek (${pipSum(dice)}) jest tylko ciekawostk\u0105 \u2014 o wygranej decyduje uk\u0142ad.">
    <span class="pk-hand-top"><b>${h.name}</b>${detail ? `<span class="pk-hand-detail">${detail}</span>` : ""}</span>
    <span class="pk-ladder" aria-label="Uk\u0142ad ${step} z 8">${bars}</span>
    <small class="pk-sum">suma oczek ${pipSum(dice)}</small></span>`;
  }
  function seatHtml({ name, dice, pick, show, who, badge, hand, win, lose }) {
    const h = dice ? evaluateHand(dice) : null;
    return `<div class="pk-seat ${pick ? "is-turn" : ""} ${win ? "is-win" : ""} ${lose ? "is-lose" : ""}">
    <div class="pk-who"><strong>${esc4(name)}</strong>${badge ? `<span class="pk-badge">${badge}</span>` : ""}
      ${dice && hand !== false ? handBadge(h, dice) : ""}
      ${win ? '<span class="pk-crown" aria-label="Zwyci\u0119zca">\u265B</span>' : ""}</div>
    ${dice ? diceRow(dice, { who, pick, show }) : `<div class="pk-dice pk-dice--empty">${'<span class="pk-die-ghost"></span>'.repeat(5)}</div>`}
  </div>`;
  }
  function potHtml() {
    const bank = S.mode === "locals" ? 2 : S.mode === "witcher" ? 1 : 0;
    const you = S.mode === "solo" ? 1 : 1;
    const coin = (k, n, lab) => `<span class="pk-coins" title="${lab}">${Array.from({ length: n }, (_, i) => `<img src="./img/gold/coin-${k}.png" alt="" style="--i:${i}">`).join("")}</span>`;
    if (S.mode === "practice") {
      const best = series.best ? `${series.best.name} ${handDetail(series.best)}`.trim() : "\u2014";
      return `<div class="pk-pot pk-series"><span class="pk-pot-n">Trening \xB7 bez z\u0142ota</span>
      <span class="pk-score" aria-label="Wynik serii"><b>Ty ${series.you}</b> : <b>${series.bot} Bot</b></span>
      <small>rund: ${series.rounds} \xB7 Tw\xF3j najlepszy uk\u0142ad: ${best}</small></div>`;
    }
    if (S.mode === "solo") return `<div class="pk-pot">${coin("gold", 1, "Twoje 1 z\u0142oto")}<small>wp\u0142ata 1 \xB7 nagroda z tabeli</small></div>`;
    const opp = S.mode === "witcher" ? 1 : 0;
    return `<div class="pk-pot">${coin("gold", you + opp, "wp\u0142aty graczy")}${coin("silver", bank, "bank dok\u0142ada")}<span class="pk-pot-n">pula 3</span><small>wygrany bierze wszystko</small></div>`;
  }
  function resultHtml() {
    const { state: state5, escapeHtml: escapeHtml7 } = ctx;
    const r = S.result;
    const me = state5.roster[state5.activeIndex];
    const goldNote = r.changes.map((c) => `${escapeHtml7(state5.roster[c.idx]?.name || "")} ${c.delta > 0 ? `dostaje ${zlotych(c.delta)}` : `traci ${zlotych(-c.delta)}`}`).join(" \xB7 ");
    let banner;
    if (S.mode === "solo") {
      banner = `<strong>${r.ha.name}</strong> \u2014 nagroda z banku: <strong>${zlotych(r.reward)}</strong> (wp\u0142acone 1 z\u0142oto ju\u017C odj\u0119te)`;
    } else {
      const winName = r.winner === "active" ? me.name : oppName();
      banner = `${S.mode === "locals" && r.winner === "inactive" ? "Wygrywaj\u0105" : "Wygrywa"} <strong>${escapeHtml7(winName)}</strong>${r.tie ? " \u2014 pe\u0142ny remis, wygrywa aktywny gracz" : ""}`;
      if (S.mode === "locals" && r.winner !== "active") banner += " \xB7 pula wraca do banku";
    }
    const why = S.mode === "solo" ? `Uk\u0142ad \u201E${r.ha.name}\u201D daje ${zlotych(r.reward)} z banku.` : explainDuel(S.a, S.b);
    return `<div class="pk-result ${S.mode !== "solo" && r.winner === "inactive" ? "is-lost" : "is-won"}">
    <p class="pk-banner">${banner}</p>
    <p class="pk-why">${why}</p>
    ${r.changes.length ? `<p class="pk-gold">${r.applied ? `${goldNote}` : "Cofni\u0119to \u2014 z\u0142oto bez zmian"}</p>` : ""}
  </div>`;
  }
  function renderPoker() {
    const { state: state5, activePlayer: activePlayer4, escapeHtml: escapeHtml7, isSolo: isSolo5 } = ctx;
    const p = activePlayer4();
    if (S && S.player !== state5.activeIndex) S = null;
    if (!S) {
      const opts = pokerOptions();
      overlay(
        `<h2 class="pk-title">Ko\u015Bciany poker</h2><p class="pk-sub">Z kim grasz? Ko\u015Bci rzuca poradnik, uk\u0142ady liczy sam.</p> 
       <div class="tile-grid pk-pick">${opts.map(
          (o, i) => `<button type="button" class="choice tile ${o.disabled ? "choice-disabled" : ""}" data-pk-pick="${i}" ${o.disabled ? "disabled" : ""}>
             <span class="tile-art tile-art--icon pk-pick-art">${dieFaceSvgHtml([6, 4, 5, 3][i % 4])}${dieFaceSvgHtml([2, 5, 1, 6][i % 4])}</span>
             <strong class="tile-title">${escapeHtml7(o.title)}</strong><span class="tile-cap">${o.cap}</span></button>`
        ).join("")}</div>
       <div class="pk-rules">${moreHtml("Zasady pokera", rulesHtml(isSolo5()))}</div>`
      );
      root.querySelectorAll("[data-pk-pick]").forEach(
        (b) => b.addEventListener("click", () => {
          const o = opts[Number(b.getAttribute("data-pk-pick"))];
          startSession(o.mode, o.opp);
          ctx.render();
        })
      );
      return;
    }
    const solo = S.mode === "solo";
    const st = S.stage;
    const oppTurn = st === "opp";
    const meTurn = st === "active";
    const res = S.result;
    const hint = {
      ready: solo ? "Wp\u0142a\u0107 1 z\u0142oto i rzu\u0107 5 ko\u015B\u0107mi." : "Ka\u017Cdy wp\u0142aca z\u0142oto, bank dok\u0142ada. Oboje rzucacie naraz.",
      opp: oppIsBot() ? `${oppName()} wybieraj\u0105 ko\u015Bci do przerzutu\u2026` : `${oppName()}: dotknij ko\u015Bci do przerzutu (raz), potem \u201EPrzerzu\u0107\u201D.`,
      active: solo ? "Dotknij ko\u015Bci do przerzutu (raz) albo zostaw." : `${p.name}: dotknij ko\u015Bci do przerzutu (raz) albo zostaw.`,
      "opp-show": `${oppName()} przerzucaj\u0105 zaznaczone ko\u015Bci\u2026`,
      result: ""
    }[st];
    const picked = S.mask.filter(Boolean).length;
    let actions = "";
    if (st === "ready") actions = `<button type="button" class="btn btn-primary pk-go" id="pk-roll">Rzu\u0107 ko\u015B\u0107mi</button>`;
    else if (oppTurn && !oppIsBot() || meTurn)
      actions = `<button type="button" class="btn btn-primary pk-go" id="pk-reroll" ${picked ? "" : "disabled"}>Przerzu\u0107 ${picked ? picked : ""}</button>
      <button type="button" class="btn btn-secondary" id="pk-keep">Zostaw</button>`;
    else if (st === "result")
      actions = `${res.changes.length ? `<button type="button" class="btn btn-secondary" id="pk-undo">${res.applied ? "Cofnij z\u0142oto" : "Dopisz z\u0142oto"}</button>` : ""}
      ${S.mode === "practice" ? `<button type="button" class="btn btn-secondary" id="pk-again">Jeszcze raz</button><button type="button" class="btn btn-secondary" id="pk-reset">Wyzeruj wynik</button>` : ""}
      <button type="button" class="btn btn-primary pk-go" id="pk-done">Wr\xF3\u0107 do tury</button>`;
    const topSeat = solo ? "" : seatHtml({
      name: oppName(),
      dice: S.b,
      pick: oppTurn && !oppIsBot(),
      show: st === "opp-show",
      who: "b",
      badge: S.mode === "practice" ? "" : oppIsBot() ? "bot" : "rywal",
      win: res && res.winner === "inactive",
      lose: res && res.winner === "active"
    });
    const meSeat = seatHtml({
      name: p.name,
      dice: S.a,
      pick: meTurn,
      who: "a",
      badge: solo ? "" : "aktywny",
      win: res && (solo || res.winner === "active"),
      lose: res && !solo && res.winner === "inactive"
    });
    overlay(
      `<div class="pk pk--${S.mode} pk--${st}">
      <div class="pk-side">${potHtml()}<p class="pk-hint">${hint}</p><div class="pk-rules">${moreHtml("Zasady i uk\u0142ady", rulesHtml(isSolo5()))}</div></div>
      <div class="pk-table">${topSeat}${meSeat}</div>
      ${res ? resultHtml() : ""}
      <div class="pk-actions">${actions}</div>
    </div>`
    );
    S.fresh = NO_MASK();
    const $ = (s) => root.querySelector(s);
    const pickSide = oppTurn && !oppIsBot() ? "b" : meTurn ? "a" : null;
    if (pickSide) {
      root.querySelectorAll(".pk-die:not([disabled])").forEach(
        (b) => b.addEventListener("click", () => {
          const i = Number(b.getAttribute("data-die"));
          S.mask[i] = !S.mask[i];
          ctx.render();
        })
      );
    }
    $("#pk-roll")?.addEventListener("click", () => doRoll());
    $("#pk-reroll")?.addEventListener("click", () => finishReroll(pickSide));
    $("#pk-keep")?.addEventListener("click", () => {
      S.mask = NO_MASK();
      finishReroll(pickSide);
    });
    $("#pk-undo")?.addEventListener("click", () => {
      applyLedger(!S.result.applied);
      ctx.render();
    });
    $("#pk-again")?.addEventListener("click", () => {
      startSession("practice");
      ctx.render();
    });
    $("#pk-reset")?.addEventListener("click", () => {
      series = { you: 0, bot: 0, rounds: 0, best: null };
      ctx.render();
    });
    $("#pk-done")?.addEventListener("click", () => leave());
    if (oppTurn && oppIsBot()) {
      const tok = S.token;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!S || S.token !== tok || S.stage !== "opp") return;
        S.mask = botChooseReroll(S.b);
        S.stage = "opp-show";
        ctx.render();
      }, 900);
    }
    if (st === "opp-show") {
      const tok = S.token;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!S || S.token !== tok) return;
        finishReroll("b");
      }, 900);
    }
  }
  function leave() {
    closePokerOverlay();
    S = null;
    const { state: state5, setTurn: setTurn3 } = ctx;
    setTurn3("I", "after-move");
  }
  function rulesHtml(solo) {
    return `<ul class="checklist">
    <li>Poker to <strong>opcjonalna akcja fazy I</strong>, raz na tur\u0119 z ka\u017Cdym wied\u017Aminem; potrzebujecie po min. 1 z\u0142ocie.</li>
    <li><strong>Z wied\u017Aminem:</strong> ka\u017Cdy wp\u0142aca 1 z\u0142oto, bank dok\u0142ada 1 (pula 3). <strong>Z miejscowymi</strong> (Novigrad, Loc Ichaer): wp\u0142acasz 1, bank dok\u0142ada 2; wygrana = 3 z\u0142ota, przegrana = pula wraca do banku.</li>
    <li>Oboje rzucacie 5 ko\u015B\u0107mi naraz. Potem <strong>nieaktywny</strong> raz przerzuca wybrane ko\u015Bci, potem <strong>aktywny</strong> (nowe warto\u015Bci s\u0105 wi\u0105\u017C\u0105ce).</li>
    <li>Uk\u0142ady od najni\u017Cszego: ${HANDS.slice(1).map((h) => h.name).join(" \u2192 ")}. Ma\u0142y strit = 1\u20135, du\u017Cy = 2\u20136.</li>
    <li>Ten sam uk\u0142ad: wygrywa wy\u017Csza warto\u015B\u0107 (para pi\u0105tek &gt; para tr\xF3jek), potem kolejne ko\u015Bci. Full: najpierw tr\xF3jka, potem para. Pe\u0142ny remis: wygrywa <strong>aktywny</strong> gracz.</li>
    <li>Po pokerze z kim\u015B nie walczysz z nim w fazie II tej tury.</li>
    <li class="note">Za\u0142o\u017Cenia spoza instrukcji: pozosta\u0142e ko\u015Bci por\xF3wnujemy od najwy\u017Cszej, dwie pary \u2014 najpierw wy\u017Csza para; bez uk\u0142adu \u2014 ko\u015Bci od najwy\u017Cszej. Miejscowych prowadzi bot (instrukcja ka\u017Ce rzuca\u0107 za nich graczowi po prawej).</li>
    ${solo ? `<li class="note">Solo: wp\u0142acona 1 z\u0142oto jest tracona (to nasza interpretacja \u2014 instrukcja podaje tylko nagrod\u0119 z banku).</li>` : ""}
  </ul>
  ${solo ? SOLO_POKER_TABLE : ""}`;
  }

  // js/player-board.js
  var PB_MODES = {
    school: { title: "Trening w szkole", note: (v) => `P\u0142acisz z\u0142oto r\xF3wne poziomowi docelowemu (${v + 1} z\u0142 \u2192 poziom ${v + 1}).` },
    free: { title: "Darmowy trening", note: () => "Podnie\u015B atrybut o 1, je\u015Bli nie jest wy\u017Cszy ni\u017C poziom wied\u017Amina." },
    reward: { title: "Nagroda: +1 atrybut", note: () => "Nagroda = tylko 1 podniesienie o 1, bez kosztu. Ogranicza j\u0105 wy\u0142\u0105cznie poziom V (s. 16 i FAQ 7) \u2014 poziom wied\u017Amina nie." },
    manual: { title: "Twoja planszetka", note: () => "Przesu\u0144 klocek o 1 (bez kosztu)." }
  };
  function pct(v, t) {
    return `${(v / t * 100).toFixed(2)}%`;
  }
  function canRaise(p, id, mode, ownSchool, used = false) {
    const cur = p.attrs[id] || 1;
    if (cur >= 5) return { ok: false, why: mode === "reward" ? "ju\u017C na V \u2014 nagroda przepada (FAQ 7)" : "ju\u017C na V" };
    if (used && mode !== "manual") return { ok: false, why: mode === "reward" ? "nagroda ju\u017C wykorzystana" : "akcja obszaru ju\u017C wykonana (raz na tur\u0119)" };
    const level = p.attrs.level || 1;
    if (mode === "school") {
      if (id === "specialty" && !ownSchool) return { ok: false, why: "specjalno\u015B\u0107 tylko w swojej szkole" };
      const cost = cur + 1;
      if ((p.gold || 0) < cost) return { ok: false, why: `brak z\u0142ota (${p.gold || 0}/${cost})` };
      return { ok: true, cost };
    }
    if (mode === "free" && cur > level) return { ok: false, why: `atrybut ${cur} > poziom ${level}` };
    return { ok: true, cost: 0 };
  }
  var ROMAN2 = ["", "I", "II", "III", "IV", "V"];
  var ATTR_LABEL2 = { attack: "Atak", defense: "Obrona", alchemy: "Alchemia", specialty: "Specjalno\u015B\u0107" };
  var ATTR_VERB = { attack: "atak", defense: "obron\u0119", alchemy: "alchemi\u0119", specialty: "specjalno\u015B\u0107" };
  function snapshotAttrs(p) {
    return { attrs: { ...p.attrs }, shield: p.shield, gold: p.gold, elixirs: p.elixirs || 0 };
  }
  function playerBoardHtml(p, { mode = "manual", ownSchool = true, focus = null, undo = null, reset = false, gain = null, used = false } = {}) {
    ensureCombatTrack(p);
    const sid = p.schoolId && BOARD[p.schoolId] ? p.schoolId : "niedzwiedz";
    const g = BOARD[sid];
    const col = SCHOOL_COLOR[sid] || "#b8923e";
    const at = ([x, y]) => `left:${pct(x, g.w)};top:${pct(y, g.h)}`;
    const cubes = ATTR_ORDER.map((id) => `<i class="pc-cube${focus && focus !== id ? " is-dim" : ""}" data-cube="${id}" style="${at(attrPos(sid, id, p.attrs[id] || 1))}"></i>`).join("");
    const track = focus ? [1, 2, 3, 4, 5].map((v) => `<i class="pb-slot${v === (p.attrs[focus] || 1) ? " is-cur" : v === (p.attrs[focus] || 1) + 1 ? " is-next" : ""}" style="${at(attrPos(sid, focus, v))}"></i>`).join("") : "";
    const level = `<i class="pc-cube pc-cube--lvl${focus ? " is-dim" : ""}" data-cube="level" style="${at(levelPos(sid, p.attrs.level || 1))}"></i>`;
    const shield = `<i class="pc-shield${focus && focus !== "defense" ? " is-dim" : ""}" data-cube="shield" style="${at(shieldPos(sid, Math.min(4, p.shield ?? p.attrs.defense)))}"></i>`;
    const ghosts = ATTR_KEYS.map((a) => {
      const cur = p.attrs[a.id] || 1;
      const r = canRaise(p, a.id, mode, ownSchool, used);
      if (cur >= 5 || focus && focus !== a.id) return "";
      return `<button type="button" class="pb-up${r.ok ? "" : " is-off"}" data-pb-up="${a.id}" style="${at(attrPos(sid, a.id, cur + 1))}" aria-label="+1 ${a.label}">+</button>`;
    }).join("");
    const lv = levelUpStatus(p);
    const lvGhost = !focus && (p.attrs.level || 1) < 5 ? `<button type="button" class="pb-up pb-up--lvl${lv.can ? "" : " is-off"}" data-pb-level style="${at(levelPos(sid, (p.attrs.level || 1) + 1))}" aria-label="Awans">+</button>` : "";
    const chips = ATTR_KEYS.map((a) => {
      const cur = p.attrs[a.id] || 1;
      const r = canRaise(p, a.id, mode, ownSchool, used);
      const cap = cur >= 5 ? "V \u2014 maks." : r.ok ? mode === "school" ? `\u2212${r.cost} z\u0142` : "+1" : r.why;
      return `<button type="button" class="pb-chip${r.ok ? "" : " is-off"}" data-pb-up="${a.id}"><b>${a.label} ${ROMAN2[cur]}</b><span>${r.ok ? "\u2192 " + ROMAN2[cur + 1] + " \xB7 " + cap : cap}</span></button>`;
    }).join("");
    const lvChip = `<button type="button" class="pb-chip${lv.can ? "" : " is-off"}" data-pb-level><b>Poziom ${ROMAN2[p.attrs.level || 1]}</b><span>${lv.can ? "\u2192 awans" : "awans zablokowany"}</span></button>`;
    const m = PB_MODES[mode] || PB_MODES.manual;
    const undoBtn = `<div class="pb-undo-row"><button type="button" class="pb-undo" data-pb-undo${undo ? "" : " disabled"}>\u21B6 Cofnij</button><button type="button" class="pb-undo" data-pb-reset${reset ? "" : " disabled"}>\u27F2 Przywr\xF3\u0107 stan pocz\u0105tkowy</button></div>`;
    const gx = gain === "elixir" ? { elixir: true } : gain || {};
    const gainHtml = (gx.level ? `<div class="pb-gain pb-gain--lvl"><div><b>Awans: poziom ${ROMAN2[gx.level.to]}!</b><span>Wszystkie atrybuty s\u0105 wy\u017Cej ni\u017C poziom \u2014 awansujesz od razu (s. 10). Dobierz ${gx.level.draw} ${gx.level.draw === 1 ? "kart\u0119" : "karty"} z talii akcji.</span></div></div>` : "") + (gx.elixir ? `<div class="pb-gain"><img src="./img/cards/elixir-back.webp" alt="Karta eliksiru" /><div><b>Dobierz 1 eliksir</b><span>Masz ${p.elixirs || 0}/4 eliksir\xF3w</span></div></div>` : "");
    let panel;
    if (focus) {
      const cur = p.attrs[focus] || 1;
      const level2 = p.attrs.level || 1;
      const r = canRaise(p, focus, mode, ownSchool, used);
      const lab = ATTR_LABEL2[focus];
      const cond = mode === "free" ? `<p class="pb-cond ${r.ok ? "is-ok" : "is-no"}"><span class="pb-cond__mark">${r.ok ? "\u2713" : "\u2715"}</span><span>${lab} <b>${ROMAN2[cur]}</b> ${cur <= level2 ? "\u2264" : ">"} poziom <b>${ROMAN2[level2]}</b><br>${r.ok ? "mo\u017Cesz trenowa\u0107 za darmo" : r.why === "ju\u017C na V" ? "atrybut jest ju\u017C na V" : "najpierw awansuj poziom wied\u017Amina"}</span></p>` : `<p class="pb-cond ${r.ok ? "is-ok" : "is-no"}"><span class="pb-cond__mark">${r.ok ? "\u2713" : "\u2715"}</span><span>${r.ok ? m.note(cur - 1) : r.why}</span></p>`;
      const extra = focus === "alchemy" ? `<p class="pb-hint">Przy ka\u017Cdym podniesieniu alchemii dobierasz 1 eliksir.</p>` : focus === "defense" ? `<p class="pb-hint">Obrona podnosi te\u017C klocek tarczy.</p>` : "";
      const btn = cur >= 5 ? "" : `<button type="button" class="btn btn-primary pb-go${r.ok ? "" : " is-off"}" data-pb-up="${focus}">Podnie\u015B ${ATTR_VERB[focus]} \u2192 ${ROMAN2[cur + 1]}</button>`;
      panel = `<div class="pb-panel"><h3>${lab} ${ROMAN2[cur]}</h3>${undoBtn}${gainHtml}${cond}${extra}${btn}</div>`;
    } else {
      const coins = mode === "school" ? `<p class="pb-hint pb-hint--coins">Koszt: ${[1, 2, 3, 4].map((n) => `<span class="pb-coin">${n}</span>`).join("")} = z\u0142oto r\xF3wne nowemu poziomowi atrybutu. Masz: <b>${p.gold ?? 0} z\u0142</b></p>` : "";
      panel = `<div class="pb-panel"><h3>${m.title}</h3>${undoBtn}${gainHtml}${coins}<div class="pb-chips">${chips}${lvChip}</div></div>`;
    }
    return `
  <div class="pb${focus ? " pb--focus" : ""}" style="--pc-col:${col};--ratio:${(g.w / g.h).toFixed(4)}">
    <p class="pb-note">${m.note(Math.min(...ATTR_KEYS.map((a) => p.attrs[a.id] || 1)))} Z\u0142oto: <strong>${p.gold ?? 0}</strong>. Tarcza: <strong>${p.shield ?? p.attrs.defense}</strong>.</p>
    <div class="pb-wrap"><div class="pb-board"><img src="./img/planszetki/${sid}.jpg" alt="Planszetka" />${track}${cubes}${level}${shield}${ghosts}${lvGhost}</div></div>
    ${panel}
  </div>`;
  }
  function bindPlayerBoard(root2, p, { mode = "manual", ownSchool = true, onChange, onMessage, onBefore, onUndo, onReset, onGain, onRaised, used = false } = {}) {
    const raise = (id) => {
      const r = canRaise(p, id, mode, ownSchool, used);
      if (!r.ok) return onMessage?.(r.why);
      const before = snapshotAttrs(p);
      const elBefore = p.elixirs || 0;
      let res;
      let lvl = null;
      if (mode === "school") res = applyFieldChange(p, `school:${id}`);
      else if (mode === "free") res = applyFieldChange(p, `attr:${id}`);
      else {
        p.attrs[id] = Math.min(5, (p.attrs[id] || 1) + 1);
        if (id === "defense") p.shield = Math.max(p.shield || 0, p.attrs.defense);
        res = { ok: true };
        if (mode === "reward") res.level = autoLevelUp(p);
      }
      if (!res.ok) return onMessage?.(res.reason);
      lvl = res.level || null;
      if (id === "alchemy" && mode !== "manual" && mode !== "school" && (p.elixirs || 0) < 4) p.elixirs = (p.elixirs || 0) + 1;
      const gained = id === "alchemy" && mode !== "manual" && (p.elixirs || 0) > elBefore;
      onBefore?.(before);
      onRaised?.();
      onGain?.(gained || lvl ? { elixir: gained, level: lvl } : null);
      const sid = p.schoolId && BOARD[p.schoolId] ? p.schoolId : "niedzwiedz";
      const g = BOARD[sid];
      const move = (key, [x, y]) => {
        const el = root2.querySelector(`[data-cube="${key}"]`);
        if (el) {
          el.classList.add("is-sliding");
          el.style.left = pct(x, g.w);
          el.style.top = pct(y, g.h);
        }
      };
      move(id, attrPos(sid, id, p.attrs[id]));
      if (id === "defense") move("shield", shieldPos(sid, Math.min(4, p.shield ?? p.attrs.defense)));
      setTimeout(() => onChange?.(), 650);
    };
    root2.querySelectorAll("[data-pb-up]").forEach((b) => b.addEventListener("click", () => raise(b.getAttribute("data-pb-up"))));
    root2.querySelectorAll("[data-pb-undo]").forEach((b) => b.addEventListener("click", () => onUndo?.()));
    root2.querySelectorAll("[data-pb-reset]").forEach((b) => b.addEventListener("click", () => onReset?.()));
    root2.querySelectorAll("[data-pb-level]").forEach(
      (b) => b.addEventListener("click", () => {
        const before = snapshotAttrs(p);
        const res = applyFieldChange(p, "level:up");
        if (!res.ok) return onMessage?.(res.reason);
        onBefore?.(before);
        onGain?.({ level: res.level });
        onChange?.();
      })
    );
  }

  // js/views/turn.js
  function buildLedger({ goldIdx, gold, repIdx, trophyIdx, trophySchool }) {
    const ledger = { applied: false };
    if (goldIdx != null && gold) ledger.gold = { idx: goldIdx, amount: gold };
    if (repIdx != null) {
      const rp = state3.roster[repIdx];
      if (rp && (rp.reputation || 0) < 4) {
        const before = rp.reputation || 0;
        ledger.rep = { idx: repIdx, before, after: before + 1, claimBefore: state3.board?.repClaim?.[before + 1] ?? null };
      }
    }
    if (trophyIdx != null && trophySchool) ledger.trophy = { idx: trophyIdx, school: trophySchool };
    return ledger;
  }
  function ledgerApply(l) {
    if (!l || l.applied) return;
    if (l.gold) state3.roster[l.gold.idx].gold = (state3.roster[l.gold.idx].gold || 0) + l.gold.amount;
    if (l.rep) {
      const rp = state3.roster[l.rep.idx];
      rp.reputation = l.rep.after;
      noteReputationClaim(state3.board, rp.schoolId, l.rep.after);
    }
    if (l.trophy) {
      const tp = state3.roster[l.trophy.idx];
      if (!tp.schoolTrophies.includes(l.trophy.school)) tp.schoolTrophies.push(l.trophy.school);
    }
    l.applied = true;
  }
  function ledgerUndo(l) {
    if (!l || !l.applied) return;
    if (l.gold) {
      const gp = state3.roster[l.gold.idx];
      gp.gold = Math.max(0, (gp.gold || 0) - l.gold.amount);
    }
    if (l.rep) {
      const rp = state3.roster[l.rep.idx];
      rp.reputation = l.rep.before;
      if (state3.board?.repClaim) state3.board.repClaim[l.rep.after] = l.rep.claimBefore;
    }
    if (l.trophy) {
      const tp = state3.roster[l.trophy.idx];
      tp.schoolTrophies = tp.schoolTrophies.filter((x) => x !== l.trophy.school);
    }
    l.applied = false;
  }
  function bindLedger(ledger) {
    appEl3.querySelector("#ledger-toggle")?.addEventListener("click", () => {
      if (ledger.applied) ledgerUndo(ledger);
      else ledgerApply(ledger);
      saveState3();
      render3();
    });
  }
  var CARD2 = "./img/cards/action/";
  var POOL_FACES = ["koszt-0-1", "koszt-0-2", "koszt-1-1", "koszt-2-1", "koszt-2-2", "koszt-0-3"].map((n) => `${CARD2}by-cost/${n}.png`);
  var SCHOOL_FACES3 = { niedzwiedz: [1, 2, 3, 4, 5, 6, 7].map((n) => `${CARD2}niedzwiedz/card-0${n}.png`) };
  var SCHOOL_BACKS3 = { niedzwiedz: `${CARD2}niedzwiedz-back.png` };
  function handFaces(sid, n) {
    const src = SCHOOL_FACES3[sid] || POOL_FACES;
    return Array.from({ length: n }, (_, i) => src[i % src.length]);
  }
  function fanHtml(faces2, { lift = -1 } = {}) {
    const n = faces2.length;
    return `<span class="p3-fan">${faces2.map((f, i) => `<img class="${i === lift ? "is-lifted" : ""}" style="--i:${i};--n:${n}" src="${f}" alt="" />`).join("")}</span>`;
  }
  var activePlayer2;
  var addTurnButtons;
  var appEl3;
  var bindAttrAdjust;
  var bindChoices;
  var bindFieldChangeModal;
  var bindMoveCostTurn;
  var bindQuestForms;
  var bindResourceAdjust;
  var bindTrailForms;
  var escapeHtml5;
  var fightOptionsFor;
  var go3;
  var isSolo3;
  var nextPlayer;
  var render3;
  var resourcesTable;
  var saveState3;
  var schoolById2;
  var setTurn;
  var state3;
  var turnShell;
  function registerViewContext3(ctx2) {
    registerPokerContext(ctx2);
    ({ activePlayer: activePlayer2, addTurnButtons, appEl: appEl3, bindAttrAdjust, bindChoices, bindFieldChangeModal, bindMoveCostTurn, bindQuestForms, bindResourceAdjust, bindTrailForms, escapeHtml: escapeHtml5, fightOptionsFor, go: go3, isSolo: isSolo3, nextPlayer, render: render3, resourcesTable, saveState: saveState3, schoolById: schoolById2, setTurn, state: state3, turnShell } = ctx2);
  }
  function stayIcon() {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 54L32 10l26 44z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M32 54V36l-9 18M32 36l9 18" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  }
  function backIcon() {
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M40 10L16 24l24 14zM12 10v28" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }
  function skipIcon() {
    return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 10l16 14L8 38zM26 10l16 14-16 14z" fill="currentColor"/></svg>`;
  }
  function monsterController(p, k) {
    const n = state3.roster.length;
    const me = state3.roster.indexOf(p);
    if (n < 2) return null;
    const idx = ((me - 1 - k % (n - 1)) % n + n) % n;
    return state3.roster[idx]?.name || null;
  }
  function fightRoundHtml(p, { hasTrail, solo }) {
    const fr = p.fightRound = p.fightRound || { n: 1, side: hasTrail ? "you" : "monster", mt: 0, pick: null };
    const you = fr.side === "you";
    const atk = p.attrs?.attack || 1;
    const steps = you ? [
      "Opcjonalnie: wypij eliksir (\u0142\u0105cznie \u2264 alchemia) lub u\u017Cyj zdolno\u015Bci",
      "Zagraj kombinacj\u0119 kart z r\u0119ki (min. 1, je\u015Bli masz karty)",
      "Policz miecze: potw\xF3r zrzuca tyle kart z talii walki",
      `Dobierz ${pl(atk, "kart\u0119", "karty", "kart")} (Tw\xF3j atak) z talii wytrzyma\u0142o\u015Bci`
    ] : solo ? ["Rzu\u0107 ko\u015Bci\u0105: 1\u20133 szar\u017Ca, 4\u20136 ugryzienie", "Odkryj 1 kart\u0119 z talii walki potwora", `Obra\u017Cenia: najpierw tarcza (${p.shield ?? p.attrs?.defense ?? 1}), potem karty z Twojej talii`] : [`Wybiera: ${monsterController(p, fr.mt) || "gracz po prawej"} (szar\u017Ca albo ugryzienie)`, "Odkryj 1 kart\u0119 z talii walki potwora i rozpatrz wybrany atak", `Obra\u017Cenia: najpierw tarcza (${p.shield ?? p.attrs?.defense ?? 1}), potem karty z Twojej talii`];
    const choice = !you ? `<div class="fr-choice"><button type="button" class="fr-pick${fr.pick === "charge" ? " on" : ""}" data-fr-pick="charge">Szar\u017Ca</button><button type="button" class="fr-pick${fr.pick === "bite" ? " on" : ""}" data-fr-pick="bite">Ugryzienie</button></div>` : "";
    return `
    <div class="fr ${you ? "fr--you" : "fr--mon"}" role="status">
      <div class="fr-head"><span class="fr-round">Runda ${fr.n}</span><strong class="fr-turn">${you ? "TWOJA TURA" : "TURA POTWORA"}</strong>${!you && !solo ? `<span class="fr-ctl">wybiera: ${escapeHtml5(monsterController(p, fr.mt) || "\u2014")}</span>` : ""}<button type="button" class="btn btn-primary fr-next" data-fr-next>${you ? "Koniec mojej tury \u2192 potw\xF3r" : "Koniec tury potwora \u2192 ja"}</button></div>
      ${choice}
      <ol class="fr-steps">${steps.map((t) => `<li>${t}</li>`).join("")}</ol>
    </div>`;
  }
  function renderTurn() {
    const { screen } = state3.turn;
    if (screen !== "poker") closePokerOverlay();
    const solo = isSolo3();
    const p = activePlayer2();
    if (screen === "hub") {
      const picker = solo ? "" : `<h3>Aktywny gracz</h3>
         <div class="choice-grid">
           ${state3.roster.map(
        (r, i) => `
             <button class="choice tile ${i === state3.activeIndex ? "active" : ""}" data-active="${i}">
               <strong class="tile-title">${escapeHtml5(r.name)}</strong>
               <span class="tile-cap">${schoolById2(r.schoolId).name}${i === 0 ? " \xB7 pierwszy" : ""}</span>
             </button>`
      ).join("")}
         </div>`;
      turnShell(
        solo ? `Twoja tura \xB7 nr ${state3.turnNumber || 1}` : `Tura: ${escapeHtml5(p.name)}`,
        `
        ${picker}
        <ol class="p3-steps p3-steps--phases">
          <li class="p3-step"><span class="tile-num">I</span><span class="tile-art tile-art--icon">${ICO.move()}</span><strong>Ruch i akcje</strong></li>
          <li class="p3-step"><span class="tile-num">II</span><span class="tile-art p2-fan"><img class="p2-fan__c p2-fan__c--l" src="./img/cards/monster-back.webp" alt="" data-card-hint="Walka: karta potwora \u2014 walczysz z potworem na swoim polu albo z innym wied\u017Aminem." /><img class="p2-fan__c p2-fan__c--m" src="./img/explore/wilds.webp" alt="" data-card-hint="Eksploracja: dobierasz kart\u0119 z talii miasta lub dziczy." /><img class="p2-fan__c p2-fan__c--r" src="./img/cards/trophy-back.webp" alt="" data-card-hint="Medytacja: gdy atrybut dojdzie do V, bierzesz trofeum." /></span><strong>Walka, eksploracja <em>albo</em> medytacja</strong><span class="tile-cap">Wybierasz jedno</span></li>
          <li class="p3-step"><span class="tile-num">III</span><span class="tile-art p3-scene">${fanHtml(handFaces(p.schoolId, 3))}</span><strong>Dobierz i kup kart\u0119</strong></li>
        </ol>
      `
      );
      if (!solo) {
        appEl3.querySelectorAll("[data-active]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state3.activeIndex = Number(btn.dataset.active);
            saveState3();
            render3();
          });
        });
      }
      addTurnButtons([
        {
          id: "go-i",
          label: `Zaczynam faz\u0119 I (${escapeHtml5(p.name)})`,
          primary: true,
          onClick: () => {
            p.nowDoing = "faza1";
            saveState3();
            setTurn("I", "phase1-start");
          }
        },
        {
          id: "to-board",
          label: "St\xF3\u0142 \u2014 mapa / reputacja / karty",
          onClick: () => go3("board")
        }
      ]);
      return;
    }
    if (screen === "poker") {
      renderPoker();
      return;
    }
    if (screen === "phase1-start") {
      turnShell(
        "Faza I \u2014 ruch",
        `
        ${tileGridHtml([
          { goto: "move", title: "Ruszam si\u0119", cap: "Wybierz s\u0105siednie pole", img: schoolFigureSrc(p.schoolId) },
          { goto: "phase2", title: "Zostaj\u0119", cap: "Bez ruchu, id\u0119 do fazy II", icon: stayIcon() }
        ])}
        ${moreHtml("Jak si\u0119 ruszy\u0107 i zasady", `<p>Ruch jest obowi\u0105zkowy albo od razu faza II. Nie zaczynasz akcj\u0105 na polu, na kt\xF3rym ju\u017C stoisz. Do fazy II mo\u017Cesz przej\u015B\u0107 w ka\u017Cdej chwili; bez kart na r\u0119ce musisz.</p>${MOVE_HELP}`)}
      `
      );
      bindChoices();
      return;
    }
    if (screen === "move-pick") {
      if (!p.locationId) {
        placeAtSchool(p, { force: true });
        p._prevSchoolId = p.schoolId;
      }
      const fromId = p.locationId;
      state3.board.highlightFrom = fromId;
      if (!state3.turn.moveTo) state3.board.selectedLoc = fromId;
      const destOk = state3.turn.moveTo && neighborsOf(fromId).includes(state3.turn.moveTo);
      if (destOk) state3.board.selectedLoc = state3.turn.moveTo;
      const popupInner = destOk ? mapLocPopupHtml(state3.turn.moveTo, {
        player: p,
        roster: state3.roster,
        monsters: state3.board.monsters
      }) : null;
      turnShell(
        "Faza I \u2014 ruch na mapie",
        `
        <div class="th-split th-split--map">
          <div class="th-split__main">
            ${mapSvgHtml(state3.board, state3.roster, {
          schoolById: schoolById2,
          highlightFromId: fromId,
          popupHtml: popupInner,
          mapOnly: true,
          activeIdx: state3.roster.indexOf(p)
        })}
          </div>
          <aside class="th-split__side">
            <p class="th-hint">Kliknij <strong>pod\u015Bwietlone pole</strong> na mapie.</p>
            <div id="th-loc-card" class="th-loc-card">${popupInner || ""}</div>
            <div id="move-pick-footer">
              ${destOk ? `<button type="button" class="btn btn-primary th-go" id="confirm-dest">Id\u0119 tutaj</button>` : `<p class="th-chosen th-chosen--none">Nie wybrano pola</p>`}
            </div>
          </aside>
        </div>
      `
      );
      if (destOk) bindMapLocPopup(appEl3);
      const updateMovePickSelection = (toId) => {
        if (!neighborsOf(fromId).includes(toId)) return;
        state3.board.selectedLoc = toId;
        state3.turn = {
          ...state3.turn || {},
          phase: "I",
          screen: "move-pick",
          moveTo: toId,
          moveCost: null,
          exploreDeck: state3.turn?.exploreDeck || null
        };
        saveState3();
        appEl3.querySelectorAll(".map-node").forEach((g) => {
          g.classList.toggle("map-node-selected", g.getAttribute("data-loc") === toId);
        });
        const stage = appEl3.querySelector(".map-stage");
        if (stage) {
          stage.classList.add("map-stage--has-popup");
          let popup = stage.querySelector("#map-loc-popup");
          if (!popup) {
            popup = document.createElement("div");
            popup.id = "map-loc-popup";
            popup.className = "map-loc-popup";
            popup.setAttribute("role", "dialog");
            popup.setAttribute("aria-live", "polite");
            stage.appendChild(popup);
          }
          popup.classList.remove("map-loc-popup--gone");
          popup.innerHTML = mapLocPopupHtml(toId, {
            player: p,
            roster: state3.roster,
            monsters: state3.board.monsters
          });
          const locCard = appEl3.querySelector("#th-loc-card");
          if (locCard) locCard.innerHTML = popup.innerHTML;
          bindMapLocPopup(appEl3);
        }
        const footer = appEl3.querySelector("#move-pick-footer");
        if (footer) {
          footer.innerHTML = `
          <button type="button" class="btn btn-primary th-go" id="confirm-dest">Id\u0119 tutaj</button>`;
          footer.querySelector("#confirm-dest")?.addEventListener("click", () => {
            if (!state3.turn.moveTo) return;
            setTurn("I", "move-cost", { moveTo: state3.turn.moveTo, moveCost: null });
          });
        }
      };
      appEl3.querySelectorAll(".map-node-reach").forEach((g) => {
        g.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const toId = g.getAttribute("data-loc");
          if (toId) updateMovePickSelection(toId);
        });
      });
      appEl3.querySelector("#confirm-dest")?.addEventListener("click", () => {
        if (!state3.turn.moveTo) return;
        setTurn("I", "move-cost", { moveTo: state3.turn.moveTo, moveCost: null });
      });
      addTurnButtons([
        {
          id: "back",
          label: "Wr\xF3\u0107",
          onClick: () => {
            state3.board.highlightFrom = null;
            setTurn("I", "phase1-start", { clearMove: true });
          }
        }
      ]);
      const sideEl = appEl3.querySelector(".th-split--map .th-split__side");
      const actEl = appEl3.querySelector("#turn-actions");
      if (sideEl && actEl) sideEl.appendChild(actEl);
      return;
    }
    if (screen === "move-cost") {
      const to = locById(state3.turn.moveTo);
      const from = locById(p.locationId);
      if (!to) {
        setTurn("I", "move-pick", { clearMove: true });
        return;
      }
      turnShell(
        "Faza I \u2014 koszt ruchu",
        `
        ${moveCostChooserHtml({
          fromLoc: from,
          toLoc: to,
          playerName: p.name,
          selectedCostId: state3.turn.moveCost,
          player: p,
          hud: true,
          extraMore: moreHtml("Co jest na tym polu?", destinationPreviewHtml(to.id, {
            player: p,
            roster: state3.roster,
            monsters: state3.board.monsters
          }))
        })}
      `
      );
      bindMoveCostTurn();
      bindChoices();
      addTurnButtons([
        { id: "back", label: "Inny cel", onClick: () => setTurn("I", "move-pick", { clearMove: true }) }
      ]);
      return;
    }
    if (screen === "field-confirm") {
      const here = locById(p.locationId) || locById(state3.turn.moveTo);
      if (!here) {
        setTurn("I", "move-pick", { clearMove: true });
        return;
      }
      ensureCombatTrack(p);
      turnShell(
        "Faza I \u2014 zmiany na planszetce",
        `
        ${questArrivalHtml(p, here.id)}
        <p class="lead">Wesz\u0142e\u015B na <strong>${escapeHtml5(here.name)}</strong>. Potwierd\u017A, co zmieniasz (atrybuty / z\u0142oto / eliksir / poziom).</p>
        ${fieldChangeModalHtml(p, here)}
      `
      );
      bindQuestForms(p);
      bindFieldChangeModal(p);
      return;
    }
    if (screen === "tracking") {
      const tr = state3.turn.tracking || { step: 1 };
      const mons = monstersForTrails(state3.board);
      const stepsBar = (n) => `<ol class="th-steps">${["Z\u0142oto z banku", "Wybierz potwora", "\u017Beton obszaru", "Po\u0142\xF3\u017C z\u0142oto"].map((t, i) => `<li class="${i + 1 < n ? "done" : i + 1 === n ? "now" : ""}"><b>${i + 1}</b> ${t}</li>`).join("")}</ol>`;
      if (tr.step === 1 || !tr.terrain) {
        const tiles = ["forest", "mountain", "water"].flatMap((t) => (mons[t] || []).slice(0, 1).map((m) => ({ data: `data-track-pick="${t}" data-monster="${m.locId}"`, title: escapeHtml5(m.loc.name), cap: `${TERRAIN[t]?.label || t}${m.level ? ` \xB7 poz. ${escapeHtml5(String(m.level))}` : ""}`, img: "./img/cards/monster-back.webp" })));
        turnShell(
          "Tropienie \u2014 wybierz potwora",
          `${stepsBar(2)}
         <p class="tile-lead">Pierwszy krok akcji: <strong>+1 z\u0142oto z banku</strong> (dopisz\u0119 je po wyborze potwora). Wska\u017C potwora, na kt\xF3rego tropisz:</p>
         ${tiles.length ? tileGridHtml(tiles) : `<p class="warn">Na stole nie ma potwora, kt\xF3rego mo\u017Cna tropi\u0107 (zaznacz potwory na planszy).</p>`}`
        );
        appEl3.querySelectorAll("[data-track-pick]").forEach(
          (b) => b.addEventListener("click", () => {
            if (!p.done?.trackGold) {
              p.gold = (p.gold || 0) + 1;
              p.done = { ...p.done || {}, trackGold: true };
              saveState3();
            }
            setTurn("I", "tracking", { tracking: { step: 3, terrain: b.getAttribute("data-track-pick"), monsterLocId: b.getAttribute("data-monster") } });
          })
        );
        addTurnButtons([{ id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("I", "after-move") }]);
        return;
      }
      const areas = LOCATIONS.filter((l) => l.terrain === tr.terrain && l.id !== p.locationId);
      turnShell(
        "Tropienie \u2014 \u017Ceton obszaru",
        `${stepsBar(3)}
       <p class="tile-lead">Dobierz \u017Ceton obszaru <strong>tego terenu (${TERRAIN[tr.terrain]?.label || tr.terrain})</strong>. Je\u015Bli to Twoje obecne pole, od\u0142\xF3\u017C go i dobierz inny. Jaki obszar jest na \u017Cetonie?</p>
       ${tileGridHtml(areas.map((l) => ({ data: `data-track-area="${l.id}"`, title: escapeHtml5(l.name), cap: `#${l.number}` })))}`
      );
      appEl3.querySelectorAll("[data-track-area]").forEach(
        (b) => b.addEventListener("click", () => {
          const areaId = b.getAttribute("data-track-area");
          ensureQuests(p).push({ id: newQuestId(), title: `Tropienie: ${locById(tr.monsterLocId)?.name || "potw\xF3r"}`, locationId: areaId, eventCard: "", trackTerrain: tr.terrain, monsterLocId: tr.monsterLocId, note: "Po\u0142\xF3\u017C \u017Ceton nazw\u0105 do g\xF3ry z 1 z\u0142otem. Gdy tu dojdziesz: we\u017A z\u0142oto i odwr\xF3\u0107 \u017Ceton w trop \u2014 pozwoli Ci zacz\u0105\u0107 walk\u0119 z tym potworem." });
          saveState3();
          setTurn("I", "tracking-done", { tracking: { areaId } });
        })
      );
      addTurnButtons([{ id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("I", "tracking", { tracking: { step: 1 } }) }]);
      return;
    }
    if (screen === "tracking-done") {
      const area = locById(state3.turn.tracking?.areaId);
      p.done = { ...p.done || {}, track: true };
      turnShell(
        "Tropienie \u2014 gotowe",
        `${`<ol class="th-steps"><li class="done"><b>1</b> Z\u0142oto z banku</li><li class="done"><b>2</b> Potw\xF3r</li><li class="done"><b>3</b> \u017Beton obszaru</li><li class="now"><b>4</b> Po\u0142\xF3\u017C z\u0142oto</li></ol>`}
       <p class="tile-lead">Po\u0142\xF3\u017C \u017Ceton <strong>nazw\u0105 do g\xF3ry</strong> z <strong>1 z\u0142otem z banku</strong> na nim${area ? ` (obszar <strong>${escapeHtml5(area.name)}</strong>)` : ""}. Gdy tam dojdziesz, poradnik przypomni, \u017Ceby wzi\u0105\u0107 z\u0142oto i odwr\xF3ci\u0107 \u017Ceton w trop.</p>
       ${tileGridHtml([{ goto: "phase2", title: "Dalej do fazy II", cap: "Tropienie zapisane", icon: skipIcon(), ready: true }])}`
      );
      bindChoices();
      return;
    }
    if (screen === "area-action") {
      const here = locById(p.locationId);
      turnShell("Akcja pola", locationActionGuideHtml(here));
      addTurnButtons([{ id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("I", "after-move") }]);
      return;
    }
    if (screen === "after-move") {
      const here = locById(p.locationId);
      const mon = monsterAt(state3.board, p.locationId);
      const pokerHere = pokerOptions().some((o) => o.mode !== "practice");
      const key = here?.actionKey || "";
      const isSchool = key === "schoolTrain";
      const isLevelFree = /Level$/.test(key);
      const monLvl = mon ? normalizeMonsterLevel(mon.level) : "";
      const others = state3.roster.filter((r) => r && r !== p && r.locationId === p.locationId);
      const attrIcon = { attackLevel: ICO.attack, defenseLevel: ICO.defense, alchemyLevel: ICO.alchemy, specialtyLevel: ICO.specialty }[key];
      const tiles = [];
      if (isSchool) tiles.push({ goto: "attrs-school", title: "Trening w szkole", cap: "Za z\u0142oto +1 atrybut", icon: ICO.trophy(), opt: true });
      else if (isLevelFree) tiles.push({ goto: "attrs-free", title: "Darmowy trening", cap: "+1 atrybut do poziomu", icon: attrIcon ? attrIcon() : ICO.attack(), opt: true });
      else if (key === "trailGold") tiles.push({ goto: "tracking", title: "Tropienie", cap: "\u017Beton obszaru i 1 z\u0142oto", icon: ICO.monster(), opt: true });
      else if (key) tiles.push({ goto: "area-action", title: "Akcja pola", cap: "Raz na tur\u0119", icon: key === "gainElixir" || key === "cintraElixir" ? ICO.elixir() : ICO.quest(), opt: true });
      if (pokerHere) tiles.push({ goto: "poker", title: "Ko\u015Bciany poker", cap: others.length ? `Z: ${others.map((o) => escapeHtml5(o.name)).join(", ")}` : "Z miejscowymi", icon: dieFaceSvgHtml(5), opt: true });
      const dn = p.done || {};
      const doneKey = { "attrs-school": trainDone(p), "attrs-free": trainDone(p), tracking: dn.track, poker: (p.pokerWithTurn || []).length > 0 };
      const qHere = ensureQuests(p).filter((q) => q.locationId === p.locationId);
      qHere.forEach((q) => tiles.push({
        data: q.trackTerrain ? `data-track-claim="${escapeHtml5(q.id)}"` : `data-quest-done="${escapeHtml5(q.id)}"`,
        title: q.trackTerrain ? "We\u017A z\u0142oto z \u017Cetonu" : "Zadanie na tym polu",
        cap: q.trackTerrain ? "Odwr\xF3\u0107 w trop" : "Wype\u0142nione \u2014 kliknij",
        icon: ICO.quest(),
        opt: true,
        quest: true
      }));
      const tileHtmlList = tiles.map((t) => {
        const done = !t.quest && doneKey[t.goto];
        return { ...t, done, cap: done ? "\u2713 zrobione" : t.quest ? `<em class="th-opt">do zrobienia</em> ${t.cap}` : `<em class="th-opt">opcjonalne</em> ${t.cap}`, ready: false };
      });
      const crop = (() => {
        if (!here) return "";
        let svg2 = mapSvgHtml(state3.board, state3.roster, { schoolById: schoolById2 });
        svg2 = svg2.replace(/viewBox="[^"]*"/, `viewBox="${Math.max(here.x - 17, -2).toFixed(1)} ${Math.max(here.y - 11, 0).toFixed(1)} 34 22"`);
        const m = svg2.match(/<svg[\s\S]*<\/svg>/);
        return m ? m[0].replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" ') : "";
      })();
      const sch = schoolById2(p.schoolId);
      turnShell(
        "Faza I \u2014 po ruchu",
        `
        <div class="th-where">
          <div class="th-where__map">${crop}</div>
          <div class="th-where__info">
            <p class="th-where__kicker">Jeste\u015B na polu</p>
            <h3 class="th-where__name">${here ? escapeHtml5(here.name) : "\u2014"}${here ? ` <small>#${here.number}</small>` : ""}</h3>
            <div class="th-where__who">
              <span class="th-who th-who--me"><img src="${schoolFigureSrc(p.schoolId)}" alt="" /><b>${escapeHtml5(p.name)}</b></span>
              ${others.map((o) => `<span class="th-who">${ICO[`school${(o.schoolId || "wilk").charAt(0).toUpperCase()}${(o.schoolId || "wilk").slice(1)}`]?.() || ""}<b>${escapeHtml5(o.name)}</b></span>`).join("")}
              ${mon ? `<span class="th-who th-who--mon"><img src="./img/cards/monster-back.webp" alt="" /><b>Potw\xF3r \xB7 poziom ${escapeHtml5(monLvl)}</b></span>` : ""}
            </div>
          </div>
        </div>
        <div class="th-aftergrid th-aftergrid--${Math.min(tileHtmlList.length, 4)}">
          ${tileHtmlList.map(tileHtml).join("")}
          <div class="th-go">
            <button type="button" class="choice th-go__main" data-goto="phase2"><span class="tile-art tile-art--icon">${skipIcon()}</span><strong class="tile-title">Dalej do fazy II</strong></button>
            <button type="button" class="choice th-go__again" data-goto="move">Ruszam si\u0119 dalej</button>
          </div>
        </div>
        <div class="th-mores">
          ${moreHtml("Zasady", `${phase1AfterMove(solo)}${mon && here ? monsterEncounterHtml(here, mon) : ""}${LOCATION_ACTIONS}`)}
        </div>
      `
      );
      bindChoices();
      bindQuestForms(p);
      return;
    }
    if (screen === "phase2") {
      ensureCombatTrack(p);
      const med = meditationStatus(p, { isSolo: solo });
      const fight = fightOptionsFor(p);
      turnShell(
        "Faza II \u2014 wyb\xF3r",
        `
        ${phase2Choices(solo, {
          meditateEnabled: med.can,
          meditateHint: med.reason,
          fightEnabled: fight.can,
          fightHint: fight.can ? solo ? "Na Twoim obszarze" : "Z potworem lub wied\u017Aminem" : fight.reason
        })}
      `
      );
      bindChoices();
      return;
    }
    if (screen === "fight") {
      const fight = fightOptionsFor(p);
      if (!fight.can) {
        setTurn("II", "phase2");
        return;
      }
      if (solo) {
        setTurn("II", fight.canMonster ? "fight-monster" : "phase2");
        return;
      }
      if (fight.canMonster && !fight.canWitcher) {
        setTurn("II", "fight-monster");
        return;
      }
      if (!fight.canMonster && fight.canWitcher) {
        setTurn("II", "fight-witcher");
        return;
      }
      turnShell(
        "Walka \u2014 typ",
        fightBranchHtml({
          monsterEnabled: fight.canMonster,
          witcherEnabled: fight.canWitcher,
          onSchool: fight.onSchool,
          witcherReason: fight.witcherReason,
          hint: fight.reason
        })
      );
      bindChoices();
      addTurnButtons([
        { id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", "phase2") }
      ]);
      return;
    }
    if (screen === "fight-monster") {
      const here = locById(p.locationId);
      const mon = monsterAt(state3.board, p.locationId);
      if (!here || !mon) {
        if (state3.turn?.fightResult) {
          setTurn("II", "fight-monster-result");
          return;
        }
        setTurn("III", "phase3", { clearFightResult: true });
        return;
      }
      ensureCombatTrack(p);
      const hasTrail = hasTrailForMonster(p, here);
      turnShell(
        "Walka z potworem \u2014 co teraz?",
        `
        <div class="th-split th-split--fight">
          <div class="th-split__main">
            ${fightRoundHtml(p, { hasTrail, solo })}
            ${questArrivalHtml(p, p.locationId)}
            ${fightUseHtml(p, { hasTrail, terrainLabel: TERRAIN[here?.terrain]?.label || here?.terrain || "?", trailIco: ICO[here?.terrain] ? ICO[here.terrain]() : "" })}
            ${moreHtml("Tracker: atrybuty, tropy, karty i z\u0142oto", `${attrsAdjustHtml(p)}${trailsHtml(p, { editable: true, board: state3.board })}${resourceAdjustHtml(p, { title: "Karty / z\u0142oto / eliksiry w walce" })}`)}
          </div>
          <aside class="th-split__side" id="fight-result">
            <p class="th-hint"><strong>Jak si\u0119 sko\u0144czy\u0142a walka?</strong></p>
            ${tileGridHtml([
          { data: 'data-fight-outcome="defeat"', title: "Pokonany", cap: "Talia potwora = 0", icon: ICO.trophy() },
          { data: 'data-fight-outcome="drive"', title: "Odp\u0119dzony", cap: "Pad\u0142e\u015B, potworowi &lt; 2 kart", icon: ICO.monster() },
          { data: 'data-fight-outcome="loss"', title: "Kl\u0119ska", cap: "Pad\u0142e\u015B, potworowi \u2265 2 kart", icon: ICO.shield() }
        ])}
            ${fightGuideHtml({ open: false })}
          </aside>
        </div>
      `
      );
      appEl3.querySelector("#jump-fight-result")?.addEventListener(
        "click",
        () => appEl3.querySelector("#fight-result")?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
      bindQuestForms(p);
      bindResourceAdjust(p);
      bindAttrAdjust(p);
      bindTrailForms(p);
      bindFightUse(appEl3);
      appEl3.querySelectorAll("[data-fr-pick]").forEach(
        (b) => b.addEventListener("click", () => {
          p.fightRound.pick = b.getAttribute("data-fr-pick");
          saveState3();
          render3();
        })
      );
      appEl3.querySelector("[data-fr-next]")?.addEventListener("click", () => {
        const fr = p.fightRound;
        if (fr.side === "you") fr.side = "monster";
        else {
          fr.side = "you";
          fr.n += 1;
          fr.mt += 1;
          fr.pick = null;
        }
        saveState3();
        render3();
      });
      appEl3.querySelectorAll("[data-fight-outcome]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const kind = btn.getAttribute("data-fight-outcome");
          delete p.fightRound;
          state3.fightsSeen = true;
          if (kind === "loss") p.phase3Target = 2;
          const plan = monsterFightOutcomePlan({
            kind,
            isSolo: solo,
            loc: here,
            monster: mon,
            spare: kind === "defeat" ? spareLevelOneCount(state3.board, state3.roster.length) : 0
          });
          if (plan.usesSpare) state3.board.spareI = spareLevelOneCount(state3.board, state3.roster.length) - 1;
          if (plan.removeMonster && p.locationId) {
            delete state3.board.monsters[p.locationId];
          }
          const pIdx = state3.roster.indexOf(p);
          plan.ledger = buildLedger({
            goldIdx: kind === "defeat" || kind === "drive" ? pIdx : null,
            gold: 2,
            repIdx: kind === "defeat" ? pIdx : null
          });
          ledgerApply(plan.ledger);
          saveState3();
          state3.board.placeError = null;
          setTurn("II", "fight-monster-result", { fightResult: plan });
        });
      });
      const fight2 = fightOptionsFor(p);
      addTurnButtons([
        { id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", solo || !(fight2.canMonster && fight2.canWitcher) ? "phase2" : "fight") }
      ]);
      return;
    }
    if (screen === "fight-monster-result") {
      const plan = state3.turn?.fightResult;
      if (!plan) {
        setTurn("III", "phase3");
        return;
      }
      const won = Boolean(plan.ledger?.applied && plan.ledger.rep && plan.ledger.rep.after >= 4);
      const needsSpawn = plan.needsSpawn && !won;
      if (needsSpawn && plan.terrain && plan.spawnLevel) {
        const cur = state3.board.monsters ? Object.entries(state3.board.monsters).find(([id, m]) => {
          if (!m || !(m.count > 0)) return false;
          const loc = locById(id);
          return loc?.terrain === plan.terrain;
        }) : null;
        if (cur) {
          const [id] = cur;
          state3.board.monsters[id] = {
            count: 1,
            level: normalizeMonsterLevel(plan.spawnLevel),
            label: `Poz. ${normalizeMonsterLevel(plan.spawnLevel)}`
          };
        }
      }
      const spawnReady = !needsSpawn || Boolean(
        plan.terrain && Object.entries(state3.board.monsters || {}).some(([id, m]) => {
          if (!m || !(m.count > 0)) return false;
          return locById(id)?.terrain === plan.terrain;
        })
      );
      const terrainIco2 = ICO[plan.terrain] ? ICO[plan.terrain]() : ICO.wild();
      turnShell(
        `Po walce \u2014 ${plan.title}`,
        monsterResultHtml(
          { ...plan, solo, needsSpawn, won },
          {
            roster: state3.roster,
            locName: locById(p.locationId)?.name || "?",
            terrainIco: terrainIco2,
            spawnPickerHtml: needsSpawn && plan.terrain ? monsterSpawnSlotHtml(state3.board, { terrain: plan.terrain, level: plan.spawnLevel }) : "",
            spawnReady,
            exception45: Boolean(plan.usesSpare)
          }
        )
      );
      bindSteps(appEl3, plan.done || (plan.done = {}), saveState3);
      bindLedger(plan.ledger || {});
      if (needsSpawn) {
        appEl3.querySelectorAll("[data-monster-cycle]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const terrain = btn.getAttribute("data-monster-cycle");
            const delta = Number(btn.getAttribute("data-delta") || 1);
            const result = cycleMonsterTerrain(state3.board, terrain, delta);
            if (result.ok && plan.spawnLevel) {
              setMonsterTerrainLevel(state3.board, terrain, normalizeMonsterLevel(plan.spawnLevel));
            }
            if (!result.ok) state3.board.placeError = result.reason;
            saveState3();
            render3();
          });
        });
        appEl3.querySelectorAll("[data-monster-num]").forEach((input) => {
          const apply = () => {
            const terrain = input.getAttribute("data-monster-num");
            const raw = String(input.value || "").trim();
            if (raw === "") return;
            const result = setMonsterTerrainByNumber(state3.board, terrain, raw, {
              level: normalizeMonsterLevel(plan.spawnLevel)
            });
            if (!result.ok) state3.board.placeError = result.reason;
            saveState3();
            render3();
          };
          input.addEventListener("change", apply);
          input.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault();
              apply();
            }
          });
        });
      }
      addTurnButtons([
        won ? { id: "end-game", label: "Koniec gry \u2014 do sto\u0142u", primary: true, onClick: () => go3("board") } : {
          id: "to3",
          label: "Dalej do fazy III",
          primary: true,
          disabled: !spawnReady,
          onClick: () => {
            p.nowDoing = "faza3";
            setTurn("III", "phase3", { clearFightResult: true });
          }
        }
      ]);
      appEl3.querySelector("[data-fx-skip]")?.addEventListener("click", () => {
        p.nowDoing = "faza3";
        setTurn("III", "phase3", { clearFightResult: true });
      });
      return;
    }
    if (screen === "fight-witcher") {
      const fight = fightOptionsFor(p);
      if (state3.turn?.witcherResult) {
        setTurn("II", "fight-witcher-result");
        return;
      }
      if (!fight.canWitcher) {
        setTurn("II", "phase2");
        return;
      }
      ensureCombatTrack(p);
      const duelBoxes = fight.others.map((o) => {
        const idx = state3.roster.indexOf(o);
        const sch = schoolById2(o.schoolId);
        return `
        <div class="guide-box" style="margin-top:0.6rem">
          <p class="step-kicker" style="margin:0">Przeciwnik</p>
          <h3 style="margin:0.2rem 0 0.5rem">${escapeHtml5(o.name)} \xB7 ${escapeHtml5(sch.name || "")}</h3>
          <div class="choice-grid">
            <button type="button" class="choice" data-duel="win" data-opp="${idx}"><strong>Wygra\u0142em (atakuj\u0105cy)</strong><span>${escapeHtml5(p.name)} pokonuje ${escapeHtml5(o.name)}</span></button>
            <button type="button" class="choice" data-duel="lose" data-opp="${idx}"><strong>Wygra\u0142 obro\u0144ca</strong><span>${escapeHtml5(o.name)} wygrywa t\u0119 walk\u0119</span></button>
          </div>
        </div>`;
      }).join("");
      turnShell(
        "Walka z wied\u017Aminem",
        `
        ${attrsAdjustHtml(p)}
        ${resourceAdjustHtml(p, { title: "Karty / z\u0142oto" })}
        ${FIGHT_WITCHER}
        <h3>Kto wygra\u0142?</h3>
        <p class="note" style="margin:0">Po rozegraniu walki wybierz wynik \u2014 poka\u017C\u0119, co dostaje zwyci\u0119zca i przegrany.</p>
        ${duelBoxes}
      `
      );
      bindResourceAdjust(p);
      bindAttrAdjust(p);
      appEl3.querySelectorAll("[data-duel]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const kind = btn.getAttribute("data-duel");
          const opp = state3.roster[Number(btn.getAttribute("data-opp"))];
          if (!opp) return;
          ensureCombatTrack(opp);
          const attackerWins = kind === "win";
          if (!attackerWins) p.phase3Target = 2;
          const winner = attackerWins ? p : opp;
          const loser = attackerWins ? opp : p;
          const gold = GOLD_VS_WITCHER_BY_REP[Math.min(3, loser.reputation || 0)] ?? 1;
          const plan = { kind, opponent: opp.name, opponentSchool: opp.schoolId, gold, winnerName: winner.name, loserName: loser.name };
          const winnerIdx = state3.roster.indexOf(winner);
          const pIdx = state3.roster.indexOf(p);
          const hasTrophy = (p.schoolTrophies || []).includes(opp.schoolId);
          if (attackerWins) plan.trophy = hasTrophy ? "duplicate" : "new";
          plan.ledger = buildLedger({
            goldIdx: winnerIdx,
            gold,
            repIdx: attackerWins && !hasTrophy ? pIdx : null,
            trophyIdx: attackerWins && !hasTrophy ? pIdx : null,
            trophySchool: opp.schoolId
          });
          ledgerApply(plan.ledger);
          state3.board.closedTaverns = { [p.locationId]: true };
          saveState3();
          setTurn("II", "fight-witcher-result", { witcherResult: plan });
        });
      });
      addTurnButtons([
        { id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", fightOptionsFor(p).canMonster && fightOptionsFor(p).canWitcher ? "fight" : "phase2") }
      ]);
      return;
    }
    if (screen === "fight-witcher-result") {
      const plan = state3.turn?.witcherResult;
      if (!plan) {
        setTurn("III", "phase3");
        return;
      }
      const oppSchool = schoolById2(plan.opponentSchool);
      turnShell("Po walce z wied\u017Aminem", witcherResultHtml(plan, { roster: state3.roster, oppSchoolName: oppSchool.name || "" }));
      bindSteps(appEl3, plan.done || (plan.done = {}), saveState3);
      bindLedger(plan.ledger || {});
      addTurnButtons([
        {
          id: "to3",
          label: "Dalej do fazy III",
          primary: true,
          onClick: () => setTurn("III", "phase3", { witcherResult: null })
        }
      ]);
      return;
    }
    if (screen === "meditate") {
      ensureCombatTrack(p);
      const med = meditationStatus(p, { isSolo: solo });
      if (!med.can && state3.turn?.meditated) {
        turnShell(
          "Medytacja \u2014 gotowe",
          `
          <p class="tip"><strong>Trofeum wzi\u0119te.</strong> Wsu\u0144 kart\u0119 odkryt\u0105 pod doln\u0105 kraw\u0119d\u017A planszetki${state3.turn?.medGain ? `, przesu\u0144 \u017Ceton reputacji na ${state3.turn.medGain.rep} i usu\u0144 z gry ${pl(state3.turn.medGain.fat, "kart\u0119", "karty", "kart")} (zm\u0119czenie z toru reputacji)` : ". Masz ju\u017C 3 reputacji: bez +reputacji i bez zm\u0119czenia, gra trwa dalej"}. Potem faza III.</p>
        `
        );
        addTurnButtons([
          { id: "attrs", label: "Planszetka (atrybuty)", onClick: () => setTurn("II", "attrs", { attrs: { mode: "manual", back: { phase: "II", screen: "meditate" } } }) },
          { id: "to3", label: "Dalej \u2192 faza III", primary: true, onClick: () => setTurn("III", "phase3") }
        ]);
        return;
      }
      if (!med.can) {
        turnShell(
          "Medytacja \u2014 niedost\u0119pna",
          `
          <p class="warn">${escapeHtml5(med.reason)}</p>
          ${meditate(solo)}
          ${attrsAdjustHtml(p)}
          <p class="note">${escapeHtml5(med.soloNote)}</p>
        `
        );
        bindAttrAdjust(p);
        addTurnButtons([{ id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", "phase2") }]);
        return;
      }
      turnShell(
        "Medytacja",
        `
        <p class="tip"><strong>OK \u2014 mo\u017Cesz medytowa\u0107.</strong> ${escapeHtml5(med.reason)}</p>
        <p class="note">${(p.reputation || 0) < 3 ? "Po wzi\u0119ciu trofeum: +1 reputacji i zm\u0119czenie (wg toru reputacji), potem faza III." : "Masz ju\u017C 3 reputacji: dostajesz kart\u0119 trofeum i jej zdolno\u015B\u0107, ale bez +reputacji i bez zm\u0119czenia. To nie ko\u0144czy gry."}</p>
        ${tileGridHtml(
          med.available.map((id) => ({
            data: `data-take-trophy="${id}"`,
            title: ATTR_KEYS.find((a) => a.id === id)?.label || id,
            cap: "We\u017A trofeum",
            img: `./img/trophy-cards/${{ attack: "atak", defense: "obrona", alchemy: "alchemia", specialty: "zdolnosc" }[id] || id}.jpg`
          }))
        )}
        ${moreHtml("Zasady medytacji", meditate(solo))}
        ${attrsAdjustHtml(p)}
        <p class="note">${escapeHtml5(med.soloNote)}</p>
      `
      );
      bindAttrAdjust(p);
      appEl3.querySelectorAll("[data-take-trophy]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-take-trophy");
          ensureCombatTrack(p);
          if (!p.attrTrophies.includes(id)) p.attrTrophies.push(id);
          if (state3.turn) state3.turn.meditated = true;
          if (state3.turn) state3.turn.medGain = null;
          if ((p.reputation || 0) < 3) {
            p.reputation = Math.min(4, (p.reputation || 0) + 1);
            noteReputationClaim(state3.board, p.schoolId, p.reputation);
            if (state3.turn) state3.turn.medGain = { rep: p.reputation, fat: fatigueForReputation(p.reputation) };
          }
          saveState3();
          render3();
        });
      });
      addTurnButtons([
        { id: "to3", label: "Dalej \u2192 faza III", primary: true, onClick: () => setTurn("III", "phase3") },
        { id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", "phase2") }
      ]);
      return;
    }
    if (screen === "explore") {
      if (state3.turn) state3.turn.exploreDeck = null;
      turnShell(
        "Eksploracja",
        exploreDeckChooserHtml({ selected: null })
      );
      appEl3.querySelectorAll("[data-explore-deck]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const deck = btn.getAttribute("data-explore-deck");
          setTurn("II", "explore-resolve", { exploreDeck: deck });
        });
      });
      addTurnButtons([
        { id: "back", label: "Wr\xF3\u0107", onClick: () => setTurn("II", "phase2", { clearExplore: true }) }
      ]);
      return;
    }
    if (screen === "explore-resolve") {
      const deck = state3.turn.exploreDeck || "city";
      turnShell(
        "Eksploracja \u2014 po karcie",
        `
        ${exploreResolveHtml({ deck, isSolo: solo, player: p, mode: state3.turn.exploreQuest, terrain: state3.turn.questTerrain })}
      `
      );
      bindResourceAdjust(p);
      bindQuestForms(p);
      bindTrailForms(p);
      addTurnButtons([
        {
          id: "attrs",
          label: "Planszetka: nagroda +1 atrybut",
          onClick: () => setTurn("II", "attrs", { attrs: { mode: "reward", back: { phase: "II", screen: "explore-resolve" } } })
        },
        {
          id: "to3",
          label: "Dalej \u2192 faza III",
          primary: true,
          onClick: () => setTurn("III", "phase3", { clearExplore: true })
        },
        {
          id: "back-deck",
          label: "Inna talia",
          onClick: () => setTurn("II", "explore", { clearExplore: true })
        }
      ]);
      return;
    }
    if (screen === "attrs") {
      const cfg = state3.turn.attrs || {};
      const mode = cfg.mode || "manual";
      const back2 = cfg.back || { phase: "I", screen: "after-move" };
      const here = locById(p.locationId);
      ensureCombatTrack(p);
      const ownSchool = !here?.school || here.school === p.schoolId;
      const fk = { attackLevel: "attack", defenseLevel: "defense", alchemyLevel: "alchemy", specialtyLevel: "specialty" }[here?.actionKey || ""];
      const focus = cfg.focus || (mode === "free" ? fk : null) || null;
      const snapNow = snapshotAttrs(p);
      if (!cfg.initial) {
        cfg.initial = snapNow;
        cfg.last = snapNow;
        cfg.hist = [];
      }
      if (JSON.stringify(snapNow) !== JSON.stringify(cfg.last)) {
        cfg.hist.push(cfg.last);
        cfg.last = snapNow;
      }
      state3.turn.attrs = cfg;
      const restoreSnap = (u) => {
        p.attrs = { ...u.attrs };
        p.shield = u.shield;
        p.gold = u.gold;
        p.elixirs = u.elixirs;
        cfg.last = u;
        cfg.gain = null;
        if (flag && !cfg.hist.length) {
          if (flag === "train") unmarkTrain(p);
          else {
            p.done = { ...p.done || {} };
            delete p.done[flag];
          }
        }
        saveState3();
        render3();
      };
      const undo = cfg.hist.length ? true : null;
      const flag = mode === "reward" ? "reward" : mode === "school" || mode === "free" ? "train" : null;
      const usedNow = flag === "train" ? trainDone(p) : !!(flag && p.done?.[flag]);
      turnShell(
        `Planszetka \u2014 ${(PB_MODES[mode] || PB_MODES.manual).title}`,
        `${playerBoardHtml(p, { mode, ownSchool, focus, undo, reset: cfg.hist.length > 0, gain: cfg.gain || null, used: usedNow })}
       <p class="pb-msg warn" id="pb-msg" hidden></p>
       ${moreHtml("Popraw r\u0119cznie (bez kosztu)", attrsAdjustHtml(p))}`
      );
      bindAttrAdjust(p);
      bindPlayerBoard(appEl3, p, {
        mode,
        ownSchool,
        used: usedNow,
        onRaised: () => {
          if (flag === "train") markTrain(p);
          else if (flag) p.done = { ...p.done || {}, [flag]: true };
        },
        onGain: (g) => {
          cfg.gain = g;
          state3.turn.attrs = cfg;
        },
        onUndo: () => {
          const u = cfg.hist.pop();
          if (u) restoreSnap(u);
        },
        onReset: () => {
          cfg.hist = [];
          restoreSnap(cfg.initial);
        },
        onChange: () => {
          saveState3();
          render3();
        },
        onMessage: (m) => {
          const el = appEl3.querySelector("#pb-msg");
          if (el) {
            el.textContent = m;
            el.hidden = false;
          }
        }
      });
      addTurnButtons([{ id: "back", label: "Gotowe", primary: true, onClick: () => {
        if (state3.turn.attrs) {
          state3.turn.attrs.gain = null;
          state3.turn.attrs.hist = null;
          state3.turn.attrs.initial = null;
          state3.turn.attrs.last = null;
        }
        setTurn(back2.phase, back2.screen);
      } }]);
      return;
    }
    if (screen === "skip-confirm") {
      turnShell(
        "Pomin\u0105\u0107 faz\u0119 II?",
        `<p class="tile-lead">Faza II (walka, medytacja <em>albo</em> eksploracja) jest cz\u0119\u015Bci\u0105 ka\u017Cdej tury. Pomi\u0144 j\u0105 tylko wtedy, gdy naprawd\u0119 nic z tego nie robisz.</p>
       ${tileGridHtml(
          [
            { goto: "phase2", title: "Wracam do fazy II", cap: "Wybior\u0119 walk\u0119, medytacj\u0119 lub eksploracj\u0119", icon: backIcon() },
            { goto: "phase3", title: "Pomijam faz\u0119 II", cap: "Przechodz\u0119 do dobierania kart", icon: skipIcon() }
          ],
          { dataChoices: "skip" }
        )}`
      );
      bindChoices();
      return;
    }
    if (screen === "phase3" || screen === "phase3-draw" || screen === "phase3-buy") {
      renderPhase3({ screen, p, solo, turnShell, addTurnButtons, setTurn, saveState: saveState3, render: render3, appEl: appEl3 });
      return;
    }
    if (screen === "turn-fix") {
      turnShell("Popraw liczby", resourceAdjustHtml(p, { title: "Co si\u0119 zmieni\u0142o?" }));
      bindResourceAdjust(p);
      addTurnButtons([{ id: "fix-done", label: "Gotowe", primary: true, onClick: () => setTurn("III", "turn-summary") }]);
      return;
    }
    if (screen === "turn-summary") {
      renderTurnSummary({ p, solo, state: state3, schoolById: schoolById2, escapeHtml: escapeHtml5, turnShell, addTurnButtons, setTurn, nextPlayer, ICO });
    }
  }

  // js/views/reference.js
  function renderRef(c) {
    const { shell: shell4, isSolo: isSolo5, go: go5, startNewAdventure: startNewAdventure3, appEl: appEl5 } = c;
    shell4(`
    <section class="panel">
      <p class="step-kicker">Na szybko</p>
      <h1>\u015Aci\u0105ga${isSolo5() ? " \xB7 solo" : ""}</h1>
      ${quickRef(isSolo5())}
      ${LOCATION_ACTIONS}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Wr\xF3\u0107 do tury</button>
        <button class="btn btn-secondary" id="to-sources">\u0179r\xF3d\u0142a i FAQ</button>
        <button class="btn btn-secondary" id="reset">Wyczy\u015B\u0107 zapis</button>
      </div>
    </section>
  `);
    appEl5.querySelector("#to-turn").addEventListener("click", () => go5("turn"));
    appEl5.querySelector("#to-sources").addEventListener("click", () => go5("sources"));
    appEl5.querySelector("#reset").addEventListener("click", () => {
      if (!window.confirm("Wyczy\u015Bci\u0107 ca\u0142y zapis poradnika (gracze, mapa, reputacja)?")) return;
      startNewAdventure3();
    });
  }
  function renderIcons(c) {
    const { shell: shell4, go: go5, appEl: appEl5 } = c;
    shell4(`
    <section class="panel sym-sheet">
      <p class="step-kicker">\u015Aci\u0105ga symboli</p>
      <h1>Ikony</h1>
      <p class="sym-lead">Dotknij symbolu, by zobaczy\u0107, co znaczy.</p>
      ${iconsLegendHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Do tury</button>
        <button class="btn btn-secondary" id="to-lexicon">Leksykon szk\xF3\u0142</button>
      </div>
    </section>
  `);
    appEl5.querySelector("#to-turn").addEventListener("click", () => go5("turn"));
    appEl5.querySelector("#to-lexicon").addEventListener("click", () => go5("lexicon"));
  }
  function renderLexicon(c) {
    const { shell: shell4, go: go5, appEl: appEl5, activePlayer: activePlayer4, escapeHtml: escapeHtml7 } = c;
    const schoolId = activePlayer4()?.schoolId;
    const mine = SCHOOL_SPECIALTIES.find((s) => s.id === schoolId);
    shell4(`
    <section class="panel">
      <p class="step-kicker">Podstawka \xB7 przy stole</p>
      <h1>Leksykon</h1>
      ${mine ? `<p class="tip"><strong>Aktywny (${escapeHtml7(activePlayer4().name)}):</strong> ${mine.name}<br>${mine.body}<br><em>Wg poziom\xF3w:</em> ${mine.levels}</p>${schoolBoardScanHtml(mine)}` : ""}
      ${lexiconHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-turn">Do tury</button>
        <button class="btn btn-secondary" id="to-sources">\u0179r\xF3d\u0142a / FAQ</button>
      </div>
    </section>
  `);
    appEl5.querySelector("#to-turn").addEventListener("click", () => go5("turn"));
    appEl5.querySelector("#to-sources").addEventListener("click", () => go5("sources"));
  }
  function renderSources(c) {
    const { shell: shell4, go: go5, appEl: appEl5 } = c;
    shell4(`
    <section class="panel">
      <p class="step-kicker">Weryfikacja zasad</p>
      <h1>\u0179r\xF3d\u0142a, filmy, FAQ</h1>
      ${sourcesHtml()}
      <div class="actions">
        <button class="btn btn-primary" id="to-home">Wr\xF3\u0107</button>
      </div>
    </section>
  `);
    appEl5.querySelector("#to-home").addEventListener("click", () => go5("home"));
  }

  // js/player-board-action-deck.js
  var CARD_ASPECT2 = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
  function deckCardImg(src, fallbackSrc) {
    const v = ACTION_DECK_ASSET_V;
    return `<img class="pb-prep-card__img" src="${src}?v=${v}" data-fallback="${fallbackSrc}?v=${v}" alt="" decoding="async" />`;
  }
  function playerBoardActionDeckMainHtml({ boardSrc, boardV }) {
    const sc = schoolActionDeckPrepScenario();
    const cardSrcs = guideActionDeckShuffleSrcs(sc.poolSize);
    const cardFallback = guideActionDeckFallbackSrc();
    const logoHint = guideActionDeckLogoHintSrc();
    const hintCard = guideActionDeckHintCardSrc();
    const logoHintBesideDeck = logoHint && hintCard ? `<aside class="pb-action-school-mark pb-action-school-mark--deck-corner" aria-hidden="true">
        <div class="pb-action-school-mark__sample">
          <img class="pb-action-school-mark__face" src="${hintCard}?v=${ACTION_DECK_ASSET_V}" alt="" decoding="async" />
          <img class="pb-action-school-mark__logo pb-action-school-mark__logo--pulse" src="${logoHint}?v=${ACTION_DECK_ASSET_V}" alt="" decoding="async" />
        </div>
      </aside>` : "";
    const shuffleCards = cardSrcs.map(
      (src, i) => `
    <div class="pb-prep-shuffle-card pb-action-shuffle-card" style="--i: ${i}" data-shuffle-i="${i}">
      ${deckCardImg(src, cardFallback)}
    </div>`
    ).join("");
    return `
    <div class="player-board-prep-layout player-board-action-layout" id="pb-action-layout">
      <div class="player-board-prep-stage player-board-action-stage">
        <header class="player-board-prep-panel player-board-prep-panel--action-caption">
          <h2 class="player-board-prep-panel__title">${sc.title}</h2>
          <p class="player-board-prep-panel__body">${sc.instruction}</p>
        </header>
        <div class="player-board-action-compose" style="--pb-board-width: ${ACTION_DECK_BOARD_WIDTH_FRAC}">
          <figure class="player-board-scan" id="player-board-scan">
            <div class="player-board-scan__stack player-board-scan__stack--compact player-board-scan__stack--action-deck">
              <img
                class="player-board-scan__img"
                src="${boardSrc}?v=${boardV}"
                alt=""
                width="1024"
                height="425"
                loading="eager"
                decoding="async"
              />
              <div class="player-board-action-deck-zone">
                <div class="player-board-action-shuffle-wrap">
                  ${logoHintBesideDeck}
                  <div class="pb-prep-shuffle pb-action-shuffle" id="pb-action-shuffle" aria-hidden="true">
                    ${shuffleCards}
                  </div>
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </div>`;
  }
  function sleep(ms) {
    return new Promise((r) => window.setTimeout(r, ms));
  }
  function remixActionShuffleFaces(root2) {
    const pool = [...guideActionDeckShuffleSrcs()];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const v = ACTION_DECK_ASSET_V;
    const fb = guideActionDeckFallbackSrc();
    root2.querySelectorAll("#pb-action-shuffle .pb-prep-card__img").forEach((img2, i) => {
      const src = pool[i % pool.length];
      img2.src = `${src}?v=${v}`;
      img2.setAttribute("data-fallback", `${fb}?v=${v}`);
    });
  }
  function bindPrepCardImages(root2) {
    root2.querySelectorAll(".pb-prep-card__img, .pb-trophy-card__img").forEach((img2) => {
      img2.addEventListener(
        "error",
        () => {
          const fb = img2.getAttribute("data-fallback");
          if (fb && img2.src !== fb) img2.src = fb;
        },
        { once: true }
      );
    });
  }
  function bindActionDeckLayoutSync(root2) {
    const stack = root2.querySelector(".player-board-scan__stack--action-deck");
    const shuffle = root2.querySelector("#pb-action-shuffle");
    const wrap = root2.querySelector(".player-board-action-shuffle-wrap");
    const zone = root2.querySelector(".player-board-action-deck-zone");
    if (!stack || !shuffle || !wrap) return () => {
    };
    const img2 = stack.querySelector(".player-board-scan__img");
    const sync = () => {
      const boardRect = (img2 || stack).getBoundingClientRect();
      const boardW = boardRect.width;
      const boardH = boardRect.height;
      if (boardH < 40 || boardW < 40) return;
      let cardH = boardH * ACTION_DECK_CARD_BOARD_HEIGHT_FRAC;
      let cardW = cardH * CARD_ASPECT2;
      shuffle.style.setProperty("--pb-shuffle-w", `${cardW}px`);
      shuffle.style.setProperty("--pb-shuffle-h", `${cardH}px`);
      shuffle.style.width = `${cardW}px`;
      shuffle.style.height = `${cardH}px`;
      wrap.style.setProperty("--pb-shuffle-w", `${cardW}px`);
      wrap.style.setProperty("--pb-shuffle-h", `${cardH}px`);
      const hintGap = ACTION_DECK_HINT_GAP_PX + cardW * ACTION_DECK_HINT_EXTRA_GAP_CARD_W_FRAC;
      wrap.style.setProperty("--pb-hint-gap", `${hintGap}px`);
      if (zone) {
        zone.style.left = `${ACTION_DECK_SLOT.leftFrac * 100}%`;
        zone.style.top = "50%";
        zone.style.width = "auto";
        zone.style.height = "auto";
        zone.style.bottom = "auto";
        const shiftLeftPx = boardW * ACTION_DECK_CARDS_SHIFT_LEFT_FRAC + cardW * ACTION_DECK_CARDS_SHIFT_EXTRA_CARD_W_FRAC;
        const shiftDownPx = boardH * ACTION_DECK_CARDS_SHIFT_DOWN_FRAC;
        zone.style.transform = `translate(${-shiftLeftPx}px, calc(-50% + ${shiftDownPx}px))`;
        const hintAside = root2.querySelector(".pb-action-school-mark--deck-corner");
        if (hintAside) hintAside.style.transform = "";
        requestAnimationFrame(() => {
          const caption = root2.querySelector(".player-board-prep-panel--action-caption");
          const hint = root2.querySelector(".pb-action-school-mark__sample");
          if (!caption || !hint || !hintAside) return;
          const delta = Math.round(hint.getBoundingClientRect().left - caption.getBoundingClientRect().left);
          if (Math.abs(delta) > 1) {
            hintAside.style.transform = `translateX(${-delta}px)`;
          }
        });
      }
    };
    const ro = new ResizeObserver(() => sync());
    ro.observe(stack);
    if (img2) {
      ro.observe(img2);
      if (!img2.complete) img2.addEventListener("load", sync, { once: true });
    }
    sync();
    requestAnimationFrame(sync);
    return () => ro.disconnect();
  }
  function bindSchoolActionDeckStep(root2) {
    const shuffle = root2.querySelector("#pb-action-shuffle");
    bindPrepCardImages(root2);
    remixActionShuffleFaces(root2);
    const disconnectLayout = bindActionDeckLayoutSync(root2);
    if (!shuffle) {
      disconnectLayout();
      return disconnectLayout;
    }
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = false;
    if (reduce) {
      shuffle.classList.add("is-idle");
      return disconnectLayout;
    }
    async function runShufflePasses() {
      for (let pass = 0; pass < 3 && !stop; pass++) {
        remixActionShuffleFaces(root2);
        shuffle.classList.remove("is-shuffling");
        void shuffle.offsetWidth;
        shuffle.classList.add("is-shuffling");
        await sleep(850);
        shuffle.classList.remove("is-shuffling");
        await sleep(180);
      }
    }
    async function loop() {
      shuffle.classList.add("is-idle");
      while (!stop) {
        await runShufflePasses();
        if (stop) break;
        await sleep(700);
      }
    }
    loop();
    return () => {
      stop = true;
      disconnectLayout();
    };
  }

  // js/player-board-trophies.js
  function trophyCardImg(back2) {
    return `<img class="pb-trophy-card__img" src="${back2}?v=1" data-fallback="${TROPHY_BACK_FALLBACK}?v=1" alt="" decoding="async" />`;
  }
  function playerBoardTrophyMainHtml({
    boardSrc,
    boardV,
    schoolId,
    playerCount
  }) {
    const sc = schoolTrophyPrepScenario(playerCount);
    const back2 = schoolTrophyBackSrc(schoolId);
    const shuffleCards = Array.from({ length: sc.poolSize }, (_, i) => `
    <div class="pb-trophy-shuffle-card" style="--i: ${i}" data-shuffle-i="${i}">
      ${trophyCardImg(back2)}
    </div>`).join("");
    return `
    <div class="player-board-trophy-layout" id="pb-trophy-layout" data-pick="${sc.pickCount}">
      <div class="player-board-trophy-layout__mat">
        <figure class="player-board-scan" id="player-board-scan">
          <div class="player-board-scan__stack player-board-scan__stack--compact player-board-scan__stack--trophy">
            <div class="pb-trophy-under" id="pb-trophy-under" aria-hidden="true"></div>
            <div class="pb-trophy-fly-layer" id="pb-trophy-fly" aria-hidden="true"></div>
            <img
              class="player-board-scan__img"
              src="${boardSrc}?v=${boardV}"
              alt=""
              width="1024"
              height="425"
              loading="eager"
              decoding="async"
            />
            <div class="pb-trophy-insert-slot" id="pb-trophy-insert-slot" aria-hidden="true"></div>
            <div class="pb-trophy-edge" id="pb-trophy-edge" aria-hidden="true"></div>
          </div>
        </figure>
      </div>
      <div class="player-board-trophy-aside">
        <aside class="player-board-trophy-panel">
          <h2 class="player-board-trophy-panel__title">${sc.title}</h2>
          <p class="player-board-trophy-panel__body">${sc.instruction}</p>
        </aside>
        <div class="player-board-trophy-shuffle-col">
          <div class="pb-trophy-shuffle" id="pb-trophy-shuffle" aria-hidden="true">
            ${shuffleCards}
          </div>
        </div>
      </div>
    </div>`;
  }
  function sleep2(ms) {
    return new Promise((r) => window.setTimeout(r, ms));
  }
  function waitTransition(el, prop = "transform") {
    return new Promise((resolve) => {
      let done = false;
      const finish2 = (ev) => {
        if (ev && ev.propertyName && ev.propertyName !== prop) return;
        if (done) return;
        done = true;
        el.removeEventListener("transitionend", finish2);
        resolve();
      };
      el.addEventListener("transitionend", finish2);
      window.setTimeout(finish2, 820);
    });
  }
  function layoutFlyCard(card, from, to, w, h, { fly = false } = {}) {
    card.style.setProperty("--w", `${w}px`);
    card.style.setProperty("--h", `${h}px`);
    card.style.setProperty("--x0", `${from.x}px`);
    card.style.setProperty("--y0", `${from.y}px`);
    card.style.setProperty("--x1", `${to.x}px`);
    card.style.setProperty("--y1", `${to.y}px`);
    card.classList.toggle("is-flying", Boolean(fly));
  }
  function measureTargets(stack, shuffle, slot) {
    const sr = stack.getBoundingClientRect();
    const dr = shuffle.getBoundingClientRect();
    const sl = slot.getBoundingClientRect();
    const deckX = dr.left - sr.left + dr.width / 2;
    const deckY = dr.top - sr.top + dr.height / 2;
    const edgeY = sl.bottom - sr.top;
    const slotLeft = sl.left - sr.left;
    const slotW = sl.width;
    return { sr, deckX, deckY, edgeY, slotLeft, slotW };
  }
  function bindTrophyCardImages(root2) {
    root2.querySelectorAll(".pb-trophy-card__img").forEach((img2) => {
      img2.addEventListener(
        "error",
        () => {
          const fb = img2.getAttribute("data-fallback");
          if (fb && img2.src !== fb) img2.src = fb;
        },
        { once: true }
      );
    });
  }
  function bindSchoolTrophyStep(root2, opts) {
    const layout = root2.querySelector("#pb-trophy-layout");
    const shuffle = root2.querySelector("#pb-trophy-shuffle");
    const stack = root2.querySelector(".player-board-scan__stack--trophy");
    const slot = root2.querySelector("#pb-trophy-insert-slot");
    const fly = root2.querySelector("#pb-trophy-fly");
    const under = root2.querySelector("#pb-trophy-under");
    const back2 = root2.querySelector(".pb-trophy-shuffle-card img")?.getAttribute("src")?.replace(/\?.*$/, "") || TROPHY_BACK_FALLBACK;
    bindTrophyCardImages(root2);
    if (!layout || !shuffle || !stack || !slot || !fly || !under || !opts?.pickCount) {
      return;
    }
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = false;
    const pickCount = opts.pickCount;
    async function runShufflePasses() {
      for (let pass = 0; pass < 3 && !stop; pass++) {
        shuffle.classList.remove("is-shuffling");
        void shuffle.offsetWidth;
        shuffle.classList.add("is-shuffling");
        await sleep2(850);
        shuffle.classList.remove("is-shuffling");
        await sleep2(180);
      }
    }
    async function flyCardsIn() {
      fly.replaceChildren();
      under.replaceChildren();
      const { sr, deckX, deckY, edgeY, slotLeft, slotW } = measureTargets(
        stack,
        shuffle,
        slot
      );
      const targetW = Math.min(sr.width * 0.2, slotW * 0.92);
      const targetH = targetW * (819 / 532);
      const startW = targetW * 0.42;
      const startH = startW * (819 / 532);
      const tx = slotLeft + (slotW - targetW) / 2;
      const stackStep = pickCount > 1 ? Math.min(targetH * 0.17, 32) : 0;
      for (let i = 0; i < pickCount && !stop; i++) {
        const el = document.createElement("div");
        el.className = "pb-trophy-fly-card";
        el.style.setProperty("--stack-i", String(i));
        el.innerHTML = trophyCardImg(back2);
        fly.appendChild(el);
        bindTrophyCardImages(el);
        const ty = edgeY - targetH / 2 + i * stackStep;
        const from = { x: deckX - startW / 2, y: deckY - startH / 2 };
        const midDeck = { x: deckX - targetW / 2, y: deckY - targetH / 2 };
        const to = { x: tx, y: ty };
        layoutFlyCard(el, from, from, startW, startH);
        el.style.opacity = "1";
        await sleep2(40);
        void el.offsetWidth;
        layoutFlyCard(el, midDeck, to, targetW, targetH, { fly: true });
        await waitTransition(el);
        if (stop) break;
        el.classList.remove("is-flying");
        el.classList.add("is-inserted");
        under.appendChild(el);
      }
      await sleep2(2200);
      fly.replaceChildren();
      under.replaceChildren();
    }
    async function loop() {
      shuffle.classList.add("is-idle");
      if (reduce) {
        slot.classList.add("is-static-demo");
        return;
      }
      while (!stop) {
        await runShufflePasses();
        if (stop) break;
        await flyCardsIn();
        await sleep2(600);
      }
    }
    loop();
    return () => {
      stop = true;
    };
  }

  // js/player-board-figure-prep.js
  var PYRAMID_TOP_IDX = [0, 1];
  var PYRAMID_BOT_IDX = [2, 3, 4];
  function playerBoardFigurePrepScenario() {
    return {
      title: "Figurka, podstawka i \u017Ceton szko\u0142y",
      instruction: "Wybierz figurk\u0119 wied\u017Amina z pude\u0142ka. Za\u0142\xF3\u017C na figurk\u0119 podstawk\u0119 w kolorze szko\u0142y oraz wyci\u0105gnij \u017Ceton szko\u0142y wied\u017Ami\u0144skiej."
    };
  }
  function prepImg(src, fallback, className) {
    const v = MAP_PREP_PAWN_ASSET_V;
    return `<img class="pb-figure-prep-img ${className}" src="${src}?v=${v}" data-fallback="${fallback}?v=${v}" alt="" decoding="async" />`;
  }
  function pyramidHtml(cellFn) {
    const row = (indices) => `<ul class="pb-figure-pyramid__row" role="list">${indices.map((i) => cellFn(SCHOOLS[i])).join("")}</ul>`;
    return `
    <div class="pb-figure-pyramid">
      ${row(PYRAMID_TOP_IDX)}
      ${row(PYRAMID_BOT_IDX)}
    </div>`;
  }
  function basePlateHtml(school) {
    return `
    <li class="pb-figure-plate pb-figure-plate--base" data-school="${school.id}">
      ${pawnBaseStandalone(SCHOOL_COLOR[school.id] || "#888888", "pb-figure-base-plate-img")}
    </li>`;
  }
  function tokenPlateHtml(school, tokFb) {
    return `
    <li class="pb-figure-plate pb-figure-plate--token" data-school="${school.id}">
      ${prepImg(schoolRepTokenSrc(school.id), tokFb, "pb-figure-plate__token")}
    </li>`;
  }
  function basesPyramidHtml() {
    return pyramidHtml((s) => basePlateHtml(s));
  }
  function tokensPyramidHtml(tokFb) {
    return pyramidHtml((s) => tokenPlateHtml(s, tokFb));
  }
  function playerBoardFigureMainHtml({
    schoolId,
    schoolName,
    playerName,
    playerSlot,
    solo
  }) {
    const sc = playerBoardFigurePrepScenario();
    const tokFb = schoolRepTokenFallbackSrc();
    return `
    <div class="player-board-figure-layout" id="pb-figure-layout" data-school="${schoolId}">
      <header class="player-board-prep-panel player-board-figure-caption">
        <h2 class="player-board-prep-panel__title">${sc.title}</h2>
        <p class="player-board-prep-panel__body">${sc.instruction}</p>
      </header>
      <div class="pb-figure-stage" aria-hidden="true">
        <div class="pb-figure-col pb-figure-col--pick">
          <p class="pb-figure-col__label">Figurka</p>
          <div class="pb-figure-pick-frame">
            ${prepImg(schoolFigureSrc(schoolId), WITCHER_FIGURE_SRC, "pb-figure-pick-img")}
          </div>
        </div>
        <div class="pb-figure-col pb-figure-col--stand">
          <p class="pb-figure-col__label">Podstawki</p>
          <div class="pb-figure-stand">${basesPyramidHtml()}</div>
        </div>
        <div class="pb-figure-col pb-figure-col--tokens">
          <p class="pb-figure-col__label">\u017Betony szk\xF3\u0142</p>
          <div class="pb-figure-token-mount">${tokensPyramidHtml(tokFb)}</div>
        </div>
      </div>
    </div>`;
  }
  function bindPlayerBoardFigureStep(root2) {
    root2.querySelectorAll(".pb-figure-prep-img").forEach((img2) => {
      img2.addEventListener(
        "error",
        () => {
          const fb = img2.getAttribute("data-fallback");
          if (!fb) return;
          if (img2.src !== fb) img2.src = fb;
        },
        { once: true }
      );
    });
  }

  // js/screen-transition.js
  var FLOW_DURATION_MS = 380;
  function motionEnabled() {
    return typeof window.matchMedia !== "function" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function viewTransitionsSupported() {
    return typeof document.startViewTransition === "function";
  }
  function legacyPanelLeaveThen(next2) {
    const appEl5 = document.getElementById("app");
    const panel = appEl5?.querySelector(".panel");
    if (!panel || !motionEnabled()) {
      next2();
      return Promise.resolve();
    }
    if (panel.classList.contains("is-leaving")) {
      return new Promise((resolve) => {
        window.setTimeout(() => {
          next2();
          resolve();
        }, FLOW_DURATION_MS + 30);
      });
    }
    panel.classList.add("is-leaving");
    return new Promise((resolve) => {
      let finished = false;
      const finish2 = () => {
        if (finished) return;
        finished = true;
        panel.removeEventListener("animationend", onEnd);
        next2();
        resolve();
      };
      const onEnd = (event) => {
        if (event.target === panel) finish2();
      };
      panel.addEventListener("animationend", onEnd);
      window.setTimeout(finish2, FLOW_DURATION_MS + 40);
    });
  }
  function markPanelEntering() {
    if (viewTransitionsSupported() || !motionEnabled()) return;
    const appEl5 = document.getElementById("app");
    const panel = appEl5?.querySelector(".panel");
    if (!panel) return;
    panel.classList.remove("is-leaving");
    panel.classList.add("is-entering");
    const done = () => {
      panel.classList.remove("is-entering");
      panel.removeEventListener("animationend", onEnd);
    };
    const onEnd = (event) => {
      if (event.target === panel) done();
    };
    panel.addEventListener("animationend", onEnd);
    window.setTimeout(done, FLOW_DURATION_MS + 50);
  }
  function runScreenTransition(update, { direction = "forward" } = {}) {
    const root2 = document.documentElement;
    if (!motionEnabled()) {
      update();
      return Promise.resolve();
    }
    root2.dataset.vtDir = direction;
    if (viewTransitionsSupported()) {
      try {
        const vt = document.startViewTransition(() => {
          update();
        });
        return vt.finished.catch(() => {
        }).finally(() => {
          delete root2.dataset.vtDir;
        });
      } catch {
        delete root2.dataset.vtDir;
      }
    }
    return legacyPanelLeaveThen(() => {
      update();
      markPanelEntering();
      delete root2.dataset.vtDir;
    });
  }

  // js/map-setup-pawns.js
  function schoolById3(id) {
    return SCHOOLS.find((s) => s.id === id) || SCHOOLS[0];
  }
  function medalSrc(id) {
    return `./img/schools/${id}.webp?v=11`;
  }
  function mapPawnsPrepPanelHtml({ roster }) {
    const chips = (roster || []).map((p, i) => {
      const sid = p.schoolId || SCHOOLS[0].id;
      const school = schoolById3(sid);
      const start = locById(schoolStartId(sid));
      const col = SCHOOL_COLOR[sid] || "#b8923e";
      return `
        <li class="pawn-chip" style="--c:${col}">
          <span class="pawn-chip__head"><img class="pawn-chip__medal" src="${medalSrc(sid)}" alt="" width="44" height="44" decoding="async" />
          <span class="pawn-chip__who"><strong>${escapeHtmlLite(p.name || `Gracz ${i + 1}`)}</strong><small>${escapeHtmlLite(school.short)}</small></span></span>
          <span class="pawn-chip__row"><img class="pawn-chip__rep" src="${schoolRepTokenSrc(sid)}" alt="" decoding="async" /><span class="pawn-chip__arrow" aria-hidden="true">\u2192</span><span class="pawn-chip__where">tor reputacji, pole <b>0</b></span></span>
          <span class="pawn-chip__row"><span class="pawn-chip__fig"><img src="${schoolFigureSrc(sid)}" alt="" decoding="async" /><i></i></span><span class="pawn-chip__arrow" aria-hidden="true">\u2192</span><span class="pawn-chip__where">${escapeHtmlLite(start?.name || "\u2014")}</span></span>
        </li>`;
    }).join("");
    return `
    <div class="map-pawns-prep-caption">
      <ul class="pawn-chips">${chips}</ul>
      <p class="pawn-caption"><strong>\u017Beton szko\u0142y</strong> na pole <strong>0</strong> toru reputacji (lewy dolny r\xF3g mapy), <strong>figurk\u0119</strong> na obszar startowy szko\u0142y.</p>
    </div>`;
  }

  // js/map/svg-projection.js
  function projectSvgElementToHost(geomEl, hostEl) {
    if (!geomEl || !hostEl || typeof geomEl.getBBox !== "function") return null;
    const ctm = geomEl.getScreenCTM?.();
    if (!ctm) return null;
    let bb;
    try {
      bb = geomEl.getBBox();
    } catch {
      return null;
    }
    if (!(bb.width > 0) || !(bb.height > 0)) return null;
    const hostR = hostEl.getBoundingClientRect();
    const corners = [
      [bb.x, bb.y],
      [bb.x + bb.width, bb.y],
      [bb.x + bb.width, bb.y + bb.height],
      [bb.x, bb.y + bb.height]
    ];
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const [x, y] of corners) {
      const sx = ctm.a * x + ctm.c * y + ctm.e;
      const sy = ctm.b * x + ctm.d * y + ctm.f;
      minX = Math.min(minX, sx);
      minY = Math.min(minY, sy);
      maxX = Math.max(maxX, sx);
      maxY = Math.max(maxY, sy);
    }
    if (!Number.isFinite(minX)) return null;
    return {
      left: minX - hostR.left,
      top: minY - hostR.top,
      width: maxX - minX,
      height: maxY - minY
    };
  }

  // js/map/coach-slot-metrics.js
  function queryActionDeckSlot(searchRoot) {
    if (!searchRoot) return null;
    return queryMapSlot(searchRoot, MAP_SLOT.ACTION_POOL) || searchRoot.querySelector(".map-action-deck-slot") || searchRoot.querySelector(`.map-card-slot[data-slot="${ACTION_DECK_SLOT_ID}"]`);
  }
  function queryActionDeckLip(searchRoot) {
    const slot = queryActionDeckSlot(searchRoot);
    return slot?.querySelector(".map-action-deck-lip") || slot?.querySelector(".map-card-slot-lip") || null;
  }
  function resolveMapWrap(layerOrRoot) {
    return layerOrRoot?.closest?.(".map-wrap") || layerOrRoot?.querySelector?.(".map-wrap") || null;
  }
  function pickSlotGeom(slotEl, metric) {
    if (!slotEl) return null;
    const lip = slotEl.querySelector?.(".map-card-slot-lip");
    const well = slotEl.querySelector?.(".map-card-slot-well");
    if (metric === "lip" && lip) return lip;
    if (metric === "well" && well) return well;
    return well || lip || slotEl;
  }
  function measureSvgGeomInLayer(positionRoot, geomEl) {
    if (!positionRoot || !geomEl) return null;
    const svg2 = geomEl.ownerSVGElement;
    if (!svg2 || typeof geomEl.getBBox !== "function") return null;
    let bb;
    try {
      bb = geomEl.getBBox();
    } catch {
      return null;
    }
    if (!(bb.width > 0) || !(bb.height > 0)) return null;
    const ctm = geomEl.getScreenCTM?.();
    if (!ctm) return null;
    const pt = svg2.createSVGPoint();
    const layerR = positionRoot.getBoundingClientRect();
    const corners = [
      [bb.x, bb.y],
      [bb.x + bb.width, bb.y],
      [bb.x + bb.width, bb.y + bb.height],
      [bb.x, bb.y + bb.height]
    ];
    const xs = [];
    const ys = [];
    for (const [x, y] of corners) {
      pt.x = x;
      pt.y = y;
      const sc = pt.matrixTransform(ctm);
      xs.push(sc.x - layerR.left);
      ys.push(sc.y - layerR.top);
    }
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    const width = Math.max(...xs) - left;
    const height = Math.max(...ys) - top;
    if (width < 1 || height < 1) return null;
    return { left, top, width, height };
  }
  function measureActionDeckLipFromViewBox(mapWrap, positionRoot) {
    const svg2 = mapWrap?.querySelector?.(".map-svg");
    if (!svg2 || !positionRoot) return null;
    const ctm = svg2.getScreenCTM?.();
    if (!ctm) return null;
    const { x, y, w, h } = actionDeckLipSvgRect();
    const pt = svg2.createSVGPoint();
    const layerR = positionRoot.getBoundingClientRect();
    const corners = [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h]
    ];
    const xs = [];
    const ys = [];
    for (const [cx, cy] of corners) {
      pt.x = cx;
      pt.y = cy;
      const sc = pt.matrixTransform(ctm);
      xs.push(sc.x - layerR.left);
      ys.push(sc.y - layerR.top);
    }
    const left = Math.min(...xs);
    const top = Math.min(...ys);
    const width = Math.max(...xs) - left;
    const height = Math.max(...ys) - top;
    if (width < 1 || height < 1) return null;
    return { left, top, width, height };
  }
  function measureClientRectInLayer(positionRoot, target) {
    const layerR = positionRoot.getBoundingClientRect();
    const targetR = target.getBoundingClientRect();
    if (layerR.width < 4 || targetR.width < 1) return null;
    return {
      left: targetR.left - layerR.left,
      top: targetR.top - layerR.top,
      width: targetR.width,
      height: targetR.height
    };
  }
  function measureSlotBoxInLayer(positionRoot, slotEl, { metric = "lip" } = {}) {
    if (!positionRoot || !slotEl) return null;
    const geom = pickSlotGeom(slotEl, metric);
    if (geom instanceof SVGElement) {
      const projected = projectSvgElementToHost(geom, positionRoot);
      if (projected) return projected;
    }
    const fromSvg = measureSvgGeomInLayer(positionRoot, geom);
    if (fromSvg) return fromSvg;
    const mapWrap = resolveMapWrap(positionRoot);
    if (metric === "lip" && slotEl.classList?.contains("map-action-deck-slot") && mapWrap) {
      const fallback = measureActionDeckLipFromViewBox(mapWrap, positionRoot);
      if (fallback) return fallback;
    }
    const target = geom || slotEl;
    return measureClientRectInLayer(positionRoot, target);
  }
  function coachLeftShufflePadBox(positionRoot, preview) {
    const mapWrap = preview?.querySelector?.(".map-wrap");
    if (!positionRoot || !mapWrap) return null;
    const origin = positionRoot.getBoundingClientRect();
    const svg2 = mapWrap.querySelector(".map-svg");
    const united = svg2?.querySelector(".map-board-united");
    const boardEl = united || svg2;
    const boardScreen = boardEl?.getBoundingClientRect();
    if (!boardScreen?.width || origin.width < 8) return null;
    const aspect = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
    const gap = 10;
    const pad = 6;
    const boardTop = boardScreen.top - origin.top;
    const boardLeft = boardScreen.left - origin.left;
    const boardH = boardScreen.height;
    const mapFace = svg2?.querySelector(".map-board-face");
    const mapFaceScreen = mapFace?.getBoundingClientRect();
    const mapTopInLayer = mapFaceScreen ? mapFaceScreen.top - origin.top : boardTop;
    const mapH = mapFaceScreen?.height ?? boardH;
    const layerW = origin.width;
    let portraitH = Math.min(Math.max(156, mapH * 0.9), mapH - 6);
    portraitH = Math.min(portraitH, 300);
    let portraitW = portraitH * aspect;
    const maxStackW = Math.max(48, layerW - 2 * pad);
    if (portraitW > maxStackW) {
      portraitW = maxStackW;
      portraitH = portraitW / aspect;
    }
    const roomLeftOfBoard = boardLeft - gap - pad;
    let x0Base = pad;
    if (roomLeftOfBoard >= portraitW * 0.92) {
      x0Base = boardLeft - portraitW - gap;
    } else if (roomLeftOfBoard >= 40) {
      portraitW = Math.min(portraitW, roomLeftOfBoard);
      portraitH = portraitW / aspect;
      x0Base = boardLeft - portraitW - gap;
    }
    x0Base = Math.max(pad, Math.min(x0Base, layerW - portraitW - pad));
    const y0Base = mapTopInLayer;
    return { portraitW, portraitH, x0Base, y0Base };
  }
  function measureActionDeckLipBox(positionRoot, searchRoot) {
    if (!positionRoot) return null;
    const lip = queryActionDeckLip(searchRoot);
    if (lip) {
      const m = measureSvgGeomInLayer(positionRoot, lip);
      if (m) return m;
    }
    const mapWrap = resolveMapWrap(positionRoot) || resolveMapWrap(searchRoot);
    return mapWrap ? measureActionDeckLipFromViewBox(mapWrap, positionRoot) : null;
  }

  // js/map/overlay-layer.js
  function getMapOverlayLayer(mapWrap) {
    if (!mapWrap) return null;
    return mapWrap.querySelector('[data-map-layer="overlay"]') || mapWrap;
  }
  function getMapPositionRoot(mapWrap) {
    return getMapOverlayLayer(mapWrap) || mapWrap;
  }
  function mountCoachOverlays(preview) {
    const mapWrap = preview?.querySelector?.(".map-wrap") ?? null;
    const overlay3 = getMapOverlayLayer(mapWrap);
    const positionRoot = getMapPositionRoot(mapWrap);
    if (!preview || !overlay3) {
      return { mapWrap, overlay: overlay3, positionRoot };
    }
    preview.querySelectorAll(".setup-deal").forEach((el) => {
      if (el.parentElement !== overlay3) overlay3.appendChild(el);
    });
    return { mapWrap, overlay: overlay3, positionRoot };
  }
  function queryActionDeckSlot2(searchRoot) {
    return queryMapSlot(searchRoot, MAP_SLOT.ACTION_POOL) || searchRoot?.querySelector?.(".map-action-deck-slot") || searchRoot?.querySelector?.('.map-card-slot[data-slot="6"]') || null;
  }

  // js/map/action-deck-mount.js
  function unmountMainDeckToOverlay(preview, dealRoot) {
    const overlay3 = preview?.querySelector?.('[data-map-layer="overlay"]');
    if (!overlay3 || !dealRoot) return;
    if (dealRoot.parentElement !== overlay3) overlay3.appendChild(dealRoot);
    dealRoot.classList.remove("is-svg-anchored");
  }
  function isMainDeckSvgAnchored(dealRoot) {
    return Boolean(dealRoot?.classList?.contains("is-svg-anchored"));
  }

  // js/explore-deck-prep.js
  var EXPLORE_DECK_ASSET_V = "1";
  var EXPLORE_DECK_ART = {
    city: "./img/explore/city.webp",
    wilds: "./img/explore/wilds.webp",
    events: "./img/explore/events.webp"
  };
  function exploreShuffleStackHtml(artSrc, stackSize = COMMON_ACTION_DECK_STACK_SIZE) {
    const v = EXPLORE_DECK_ASSET_V;
    return Array.from(
      { length: stackSize },
      (_, i) => `
      <div class="setup-deal-explore-stack-card setup-deal-explore-stack-card--deck-cover" data-stack="${i}" style="--stack-i: ${i}">
        <div class="setup-deal-explore-stack-card__inner">
          <img src="${artSrc}?v=${v}" alt="" decoding="async" />
        </div>
      </div>`
    ).join("");
  }
  function exploreDeckFaceHtml(artSrc, name) {
    const v = EXPLORE_DECK_ASSET_V;
    return `
    <div class="setup-deal-card__inner setup-deal-card__inner--explore">
      <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--explore-scan">
        <img src="${artSrc}?v=${v}" alt="" decoding="async" />
        <span class="setup-deal-card__deck-name">${name}</span>
      </div>
    </div>`;
  }
  function setupExploreDecksHtml({ settled = false } = {}) {
    const done = settled ? " is-dealt is-revealed is-settled is-slot-horizontal" : "";
    const decks = [
      { deal: 0, id: "city", slot: 3, name: "Miasta", art: EXPLORE_DECK_ART.city, kind: "deck" },
      { deal: 1, id: "wilds", slot: 4, name: "Dzikie ost\u0119py", art: EXPLORE_DECK_ART.wilds, kind: "deck" },
      { deal: 2, id: "events", slot: 5, name: "Zdarzenia", art: EXPLORE_DECK_ART.events, kind: "deck" }
    ];
    return `
    <div class="setup-deal setup-deal--explore${settled ? " is-ready is-settled-layer is-positioned" : ""}" id="setup-deal-explore" aria-hidden="true">
      ${decks.map((d) => {
      const stackSize = COMMON_ACTION_DECK_STACK_SIZE;
      return `
        <div class="setup-deal-card setup-deal-card--explore setup-deal-card--explore-deck${done}" data-deal="${d.deal}" data-deck="${d.id}" data-slot-target="${d.slot}" data-card-hint="${d.name} \u2014 talia eksploracji. Karty z niej doci\u0105gasz podczas eksploracji w turze.">
          <div class="setup-deal-explore-unit">
            <div class="setup-deal-explore-shuffle" aria-hidden="true">${exploreShuffleStackHtml(d.art, stackSize)}</div>
            ${exploreDeckFaceHtml(d.art, d.name)}
          </div>
        </div>`;
    }).join("")}
    </div>`;
  }
  function setupPotionTrophyDecksHtml({ settled = false, elixirArt, trophyArt, elixirHint, trophyHint } = {}) {
    const done = settled ? " is-dealt is-revealed is-settled is-slot-horizontal" : "";
    const esc5 = (t) => String(t || "").replace(/"/g, "&quot;");
    const decks = [
      { deal: 0, id: "elixir", slot: "elixir", name: "Eliksiry", art: elixirArt, hint: elixirHint },
      { deal: 1, id: "trophy", slot: "trophy", name: "Trofea", art: trophyArt, hint: trophyHint }
    ];
    return `
    <div class="setup-deal setup-deal--explore setup-deal--potions${settled ? " is-ready is-settled-layer is-positioned" : ""}" id="setup-deal-potions" aria-hidden="true">
      ${decks.map(
      (d) => `
        <div class="setup-deal-card setup-deal-card--explore setup-deal-card--explore-deck${done}" data-deal="${d.deal}" data-deck="${d.id}" data-slot-target="${d.slot}" data-card-hint="${esc5(d.hint)}">
          <div class="setup-deal-explore-unit">
            <div class="setup-deal-explore-shuffle" aria-hidden="true">${Array.from(
        { length: COMMON_ACTION_DECK_STACK_SIZE },
        (_, i) => `
              <div class="setup-deal-explore-stack-card setup-deal-explore-stack-card--deck-cover" data-stack="${i}" style="--stack-i: ${i}">
                <div class="setup-deal-explore-stack-card__inner"><img src="${d.art}" alt="" decoding="async" /></div>
              </div>`
      ).join("")}</div>
            <div class="setup-deal-card__inner setup-deal-card__inner--explore">
              <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--explore-scan">
                <img src="${d.art}" alt="" decoding="async" />
                <span class="setup-deal-card__deck-name">${d.name}</span>
              </div>
            </div>
          </div>
        </div>`
    ).join("")}
    </div>`;
  }
  if (typeof Image !== "undefined") {
    Object.values(EXPLORE_DECK_ART).forEach((src) => {
      const img2 = new Image();
      img2.src = `${src}?v=${EXPLORE_DECK_ASSET_V}`;
      img2.decode?.().catch(() => {
      });
    });
  }

  // js/zoom.js
  var SELECTOR = ".school-board-scan img, .player-board-scan img";
  var overlay2 = null;
  function close() {
    if (!overlay2) return;
    overlay2._cleanup?.();
    overlay2.remove();
    overlay2 = null;
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) {
    if (e.key === "Escape") close();
  }
  function openMap() {
    const stageSrc = document.querySelector(".map-stage");
    if (!stageSrc) return;
    const host = stageSrc.parentElement;
    const full = (host || stageSrc).getBoundingClientRect();
    if (!full.width || !full.height) return;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    stageSrc.querySelectorAll("svg.map-svg, .setup-deal-card, .map-layer--overlay img, [data-card-hint]").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || r.width > full.width * 1.5) return;
      x0 = Math.min(x0, r.left);
      y0 = Math.min(y0, r.top);
      x1 = Math.max(x1, r.right);
      y1 = Math.max(y1, r.bottom);
    });
    if (!(x1 > x0)) {
      x0 = full.left;
      y0 = full.top;
      x1 = full.right;
      y1 = full.bottom;
    }
    const pad = 8;
    const crop = { x: Math.max(full.left, x0 - pad) - full.left, y: Math.max(full.top, y0 - pad) - full.top };
    crop.w = Math.min(full.right, x1 + pad) - full.left - crop.x;
    crop.h = Math.min(full.bottom, y1 + pad) - full.top - crop.y;
    const rect = { width: full.width, height: full.height };
    close();
    overlay2 = document.createElement("div");
    overlay2.className = "wp-zoom wp-zoom--map";
    overlay2.setAttribute("role", "dialog");
    overlay2.setAttribute("aria-modal", "true");
    overlay2.setAttribute("aria-label", "Powi\u0119kszona mapa");
    overlay2.innerHTML = `
    <div class="wp-zoom__bar">
      <p class="wp-zoom__hint">Szczypnij lub u\u017Cyj przycisk\xF3w, by przybli\u017Cy\u0107. Dotknij karty, by zobaczy\u0107, co to jest.</p>
      <button type="button" class="wp-zoom__close" aria-label="Zamknij">Zamknij \u2715</button>
    </div>
    <div class="wp-zoom__view"><div class="wp-zoom__stage"></div></div>
    <div class="wp-zoom__ctl">
      <button type="button" data-z="out" aria-label="Oddal">\u2212</button>
      <button type="button" data-z="fit" aria-label="Dopasuj do ekranu">Dopasuj</button>
      <button type="button" data-z="in" aria-label="Przybli\u017C">+</button>
    </div>`;
    const view = overlay2.querySelector(".wp-zoom__view");
    const stage = overlay2.querySelector(".wp-zoom__stage");
    const frame = document.createElement("div");
    frame.className = host.className;
    frame.style.cssText = `position:relative;width:${rect.width}px;height:${rect.height}px;margin:0;padding:0;max-width:none;max-height:none;`;
    const copy = stageSrc.cloneNode(true);
    const art = copy.querySelector(".map-board-art");
    if (art && !host.closest(".setup-board-preview") && !host.classList.contains("setup-board-preview")) art.setAttribute("href", "img/map/mapa-powiekszona.webp");
    frame.appendChild(copy);
    stage.style.width = `${rect.width}px`;
    stage.style.height = `${rect.height}px`;
    frame.style.left = `${-crop.x}px`;
    frame.style.top = `${-crop.y}px`;
    stage.style.width = `${crop.w}px`;
    stage.style.height = `${crop.h}px`;
    stage.style.overflow = "hidden";
    rect.width = crop.w;
    rect.height = crop.h;
    stage.appendChild(frame);
    document.body.appendChild(overlay2);
    let scale = 1, tx = 0, ty = 0, fit = 1;
    const MAXZ = 8;
    const apply = () => {
      const vw = view.clientWidth, vh = view.clientHeight;
      const w = rect.width * scale, h = rect.height * scale;
      tx = w <= vw ? (vw - w) / 2 : Math.min(vw * 0.75, Math.max(vw * 0.25 - w, tx));
      ty = h <= vh ? (vh - h) / 2 : Math.min(vh * 0.75, Math.max(vh * 0.25 - h, ty));
      stage.style.transform = `translate(${tx}px,${ty}px) scale(${scale})`;
    };
    const doFit = () => {
      fit = Math.min(view.clientWidth / rect.width, view.clientHeight / rect.height);
      scale = fit;
      tx = 0;
      ty = 0;
      apply();
    };
    const zoomAt = (factor, cx, cy) => {
      const next2 = Math.min(fit * MAXZ, Math.max(fit * 0.9, scale * factor));
      const k = next2 / scale;
      tx = cx - (cx - tx) * k;
      ty = cy - (cy - ty) * k;
      scale = next2;
      apply();
    };
    const center = () => ({ x: view.clientWidth / 2, y: view.clientHeight / 2 });
    overlay2.querySelector(".wp-zoom__ctl").addEventListener("click", (e) => {
      const z = e.target.closest("[data-z]")?.dataset.z;
      if (!z) return;
      const c = center();
      if (z === "fit") doFit();
      else zoomAt(z === "in" ? 1.5 : 1 / 1.5, c.x, c.y);
    });
    view.addEventListener("wheel", (e) => {
      e.preventDefault();
      const r = view.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    const ptrs = /* @__PURE__ */ new Map();
    let moved = false, last = null;
    const dist = () => {
      const [a, b] = [...ptrs.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
    const mid = () => {
      const [a, b] = [...ptrs.values()];
      const r = view.getBoundingClientRect();
      return { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top };
    };
    view.addEventListener("pointerdown", (e) => {
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
      if (ptrs.size === 1) moved = false;
      last = ptrs.size === 2 ? { d: dist(), m: mid() } : null;
    });
    const onMove = (e) => {
      const p = ptrs.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX;
      p.y = e.clientY;
      if (Math.hypot(e.clientX - p.sx, e.clientY - p.sy) > 6) moved = true;
      if (ptrs.size === 1 && moved) {
        tx += dx;
        ty += dy;
        apply();
      } else if (ptrs.size === 2 && last) {
        const d = dist(), m = mid();
        zoomAt(d / last.d, m.x, m.y);
        tx += m.x - last.m.x;
        ty += m.y - last.m.y;
        apply();
        last = { d, m };
        moved = true;
      }
    };
    const onUp = (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      last = null;
      if (moved && e.type === "pointerup") e.stopImmediatePropagation();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, true);
    window.addEventListener("pointercancel", onUp, true);
    const onResize = () => {
      const keep = scale / fit;
      fit = Math.min(view.clientWidth / rect.width, view.clientHeight / rect.height);
      scale = fit * keep;
      apply();
    };
    window.addEventListener("resize", onResize);
    overlay2._cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp, true);
      window.removeEventListener("pointercancel", onUp, true);
      window.removeEventListener("resize", onResize);
    };
    overlay2.querySelector(".wp-zoom__close").addEventListener("click", close);
    doFit();
    overlay2.querySelector(".wp-zoom__close").focus();
    document.addEventListener("keydown", onKey);
  }
  function open(src, alt) {
    close();
    overlay2 = document.createElement("div");
    overlay2.className = "wp-zoom";
    overlay2.setAttribute("role", "dialog");
    overlay2.setAttribute("aria-modal", "true");
    overlay2.setAttribute("aria-label", alt || "Powi\u0119kszony skan");
    overlay2.innerHTML = `
    <button type="button" class="wp-zoom__close" aria-label="Zamknij">Zamknij \u2715</button>
    <div class="wp-zoom__scroll"><img class="wp-zoom__img" alt="" /></div>
    <p class="wp-zoom__hint">Dotknij skan, by przybli\u017Cy\u0107 lub oddali\u0107</p>`;
    const img2 = overlay2.querySelector("img");
    img2.src = src;
    img2.alt = alt || "";
    img2.addEventListener("click", (e) => {
      e.stopPropagation();
      img2.classList.toggle("is-large");
    });
    overlay2.addEventListener("click", close);
    document.body.appendChild(overlay2);
    overlay2.querySelector("button").focus();
    document.addEventListener("keydown", onKey);
  }
  function initScanZoom() {
    document.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("[data-zoom-map]")) {
        openMap();
        return;
      }
      if (e.target instanceof Element && window.matchMedia("(orientation: landscape) and (max-height: 520px)").matches && e.target.closest(".setup-board-preview--coach .map-svg") && !e.target.closest(".board-panel, .stol-hud, .setup-screen--monsters .map-node, [data-card-hint], .setup-deal, button, input, a, .wp-zoom")) {
        openMap();
        return;
      }
      const img2 = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
      if (!img2 || img2.closest(".wp-zoom")) return;
      const src = img2.currentSrc || img2.src;
      if (!src) return;
      open(src, img2.alt);
    });
  }
  function initCardArtFallback() {
    document.addEventListener(
      "error",
      (e) => {
        const img2 = e.target;
        if (!(img2 instanceof HTMLImageElement)) return;
        const fb = img2.getAttribute("data-art-fallback");
        if (!fb || img2.dataset.artFallbackUsed === "1") return;
        img2.dataset.artFallbackUsed = "1";
        img2.src = fb;
      },
      true
    );
  }
  var AUTO_HINTS = [
    [".th-res__i:has(img[src*='common-back'])", "Karty na r\u0119ce. W fazie III dobierasz do 3 kart (po przegranej walce w tej turze \u2014 do 2)."],
    [".th-res__i:has(img[src*='coin-gold'])", "Twoje z\u0142oto. Wydajesz je w fazie III na kart\u0119 z puli oraz na koszty z kart."],
    [".th-phase[data-phase='hub']", "Start tury: przegl\u0105d trzech faz i wyb\xF3r aktywnego gracza."],
    [".th-phase[data-phase='I']", "Faza I \u2014 ruch: p\u0142acisz kartami, idziesz na s\u0105siednie pole, potem opcjonalnie tropienie."],
    [".th-phase[data-phase='II']", "Faza II \u2014 akcja: dok\u0142adnie jedna z trzech: walka, medytacja albo eksploracja."],
    [".th-phase[data-phase='III']", "Faza III \u2014 karty: odrzu\u0107, dobierz do 3 i kup 1 kart\u0119 z puli."],
    [".map-rep-track", "Tor reputacji 0\u20134. Ka\u017Cda szko\u0142a ma tu sw\xF3j \u017Ceton; zaczynacie na polu 0. Najed\u017A na \u017Ceton (dotknij), by zobaczy\u0107, czyj to."],
    [".pb-up:not(.pb-up--lvl)", "Dotknij, by przesun\u0105\u0107 klocek atrybutu o 1 w g\xF3r\u0119 na Twojej planszetce."],
    [".pb-up--lvl", "Dotknij, by awansowa\u0107 poziom wied\u017Amina (klocek poziomu o 1 w g\xF3r\u0119)."],
    [".p3-step .tile-num", "Numer fazy tury."],
    [".th-chip--to", "Pole docelowe ruchu i jego teren \u2014 od niego zale\u017Cy, jakich kart u\u017Cyjesz do zap\u0142aty."]
  ];
  var AUTO_SEL = AUTO_HINTS.map((h) => h[0]).join(", ");
  var CARD_HINT_SEL = `[data-card-hint], .action-card-img, .action-cards, ${AUTO_SEL}`;
  var ACTION_HINT = "Karta akcji \u2014 z nich sk\u0142ada si\u0119 talia Twojej szko\u0142y. Co robi konkretna karta, sprawd\u017A na jej skanie (dotknij, by powi\u0119kszy\u0107).";
  function initCardHints() {
    let tip = null;
    let timer2 = 0;
    let watch = 0;
    const textFor = (el) => {
      const own = el.getAttribute("data-card-hint");
      if (own) return own;
      if (el.matches(".action-card-img, .action-cards")) return ACTION_HINT;
      const hit = AUTO_HINTS.find(([sel]) => el.matches(sel));
      return hit ? hit[1] : "";
    };
    const hide = () => {
      clearTimeout(timer2);
      clearInterval(watch);
      if (tip) tip.remove();
      tip = null;
    };
    const show = (el) => {
      const text = textFor(el);
      if (!text) return;
      hide();
      tip = document.createElement("div");
      tip.className = "wp-card-hint";
      tip.setAttribute("role", "tooltip");
      tip.textContent = text;
      document.body.appendChild(tip);
      const r = el.getBoundingClientRect();
      const tw = tip.offsetWidth;
      const th = tip.offsetHeight;
      let left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
      let top = r.top - th - 8;
      if (top < 8) top = Math.min(r.bottom + 8, window.innerHeight - th - 8);
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
      watch = setInterval(() => {
        if (!el.isConnected) hide();
      }, 150);
    };
    document.addEventListener("pointerover", (e) => {
      if (e.pointerType !== "mouse") return;
      const el = e.target.closest?.(CARD_HINT_SEL);
      if (el) show(el);
    });
    document.addEventListener("pointerout", (e) => {
      if (e.pointerType !== "mouse") return;
      if (e.target.closest?.(CARD_HINT_SEL)) hide();
    });
    document.addEventListener("pointerup", (e) => {
      if (e.pointerType === "mouse") return;
      const el = e.target.closest?.(CARD_HINT_SEL);
      if (!el) return hide();
      show(el);
      timer2 = setTimeout(hide, 3500);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest?.(CARD_HINT_SEL)) hide();
    });
    window.addEventListener("scroll", hide, { passive: true });
  }

  // js/app.js
  var STORAGE_KEY = "wiedzmin-stary-swiat-helper-v4";
  var UI_SCALE_KEY = "wiedzmin-stary-swiat-ui-scale";
  var UI_SCALES = ["sm", "md", "lg"];
  var appEl4 = document.getElementById("app");
  function loadUiScale2() {
    try {
      let raw = localStorage.getItem(UI_SCALE_KEY) || "md";
      if (raw === "xl") raw = "lg";
      return UI_SCALES.includes(raw) ? raw : "md";
    } catch {
      return "md";
    }
  }
  function applyUiScale2(scale) {
    let next2 = scale === "xl" ? "lg" : scale;
    next2 = UI_SCALES.includes(next2) ? next2 : "md";
    document.documentElement.setAttribute("data-ui-scale", next2);
    try {
      localStorage.setItem(UI_SCALE_KEY, next2);
    } catch {
    }
    return next2;
  }
  applyUiScale2(loadUiScale2());
  if (!window.__wiedzminKeysBound) {
    window.__wiedzminKeysBound = true;
    document.addEventListener("keydown", (e) => {
      if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target;
      const typing = tag && (tag.closest && tag.closest("textarea") || tag.matches && tag.matches("input, textarea, select, [contenteditable=true]"));
      if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && !typing) {
        const group = appEl4?.querySelector(".player-count");
        if (group) {
          e.preventDefault();
          const opts = [...group.querySelectorAll("[data-players]")];
          if (!opts.length) return;
          const cur = Math.max(
            0,
            opts.findIndex((el) => el.classList.contains("is-selected") || el.getAttribute("aria-checked") === "true")
          );
          const delta = e.key === "ArrowRight" ? 1 : -1;
          const next2 = opts[(cur + delta + opts.length) % opts.length];
          next2?.click();
          return;
        }
      }
      if (e.key !== "Enter") return;
      if (typing) return;
      if (tag && tag.matches && tag.matches("button, [contenteditable=true]")) return;
      const primary = appEl4?.querySelector(".flow-actions .btn-primary:not([disabled])") || appEl4?.querySelector(".btn-primary:not([disabled])") || appEl4?.querySelector("#next:not([disabled]), #pb-next:not([disabled]), #to-roster, #to-setup, #to-turn, #confirm-order, #deal-next");
      if (!primary) return;
      e.preventDefault();
      primary.click();
    });
  }
  function defaultState() {
    return {
      view: "home",
      players: 3,
      roster: [],
      activeIndex: 0,
      setupIndex: 0,
      playerBoardIndex: 0,
      turnNumber: 1,
      adventureStarted: false,
      savedAt: null,
      turn: {
        phase: "hub",
        screen: "hub",
        moveTo: null,
        moveCost: null,
        exploreDeck: null,
        fightResult: null
      },
      board: defaultBoard(),
      orderDice: []
    };
  }
  function isSolo4() {
    return state4.players === 1;
  }
  function normalizeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    const players = Math.min(5, Math.max(1, Number(raw.players) || 3));
    const turn = raw.turn && typeof raw.turn === "object" ? {
      phase: String(raw.turn.phase || "hub"),
      screen: String(raw.turn.screen || "hub"),
      moveTo: raw.turn.moveTo ? String(raw.turn.moveTo) : null,
      moveCost: raw.turn.moveCost ? String(raw.turn.moveCost) : null,
      exploreDeck: raw.turn.exploreDeck ? String(raw.turn.exploreDeck) : null,
      exploreQuest: raw.turn.exploreQuest ? String(raw.turn.exploreQuest) : null,
      questTerrain: raw.turn.questTerrain ? String(raw.turn.questTerrain) : null,
      attrs: raw.turn.attrs && typeof raw.turn.attrs === "object" ? raw.turn.attrs : void 0,
      witcherResult: raw.turn.witcherResult && typeof raw.turn.witcherResult === "object" ? raw.turn.witcherResult : null,
      fightResult: raw.turn.fightResult && typeof raw.turn.fightResult === "object" ? raw.turn.fightResult : null
    } : base.turn;
    const board = raw.board && typeof raw.board === "object" ? {
      ...defaultBoard(),
      ...raw.board,
      monsters: raw.board.monsters || {},
      movePrompt: raw.board.movePrompt || null,
      highlightFrom: raw.board.highlightFrom || null,
      tool: raw.board.tool === "player" ? "select" : raw.board.tool || "select"
    } : defaultBoard();
    if (board.monsters?.oxenfurt) {
      board.monsters["loc-ichaer"] = board.monsters.oxenfurt;
      delete board.monsters.oxenfurt;
    }
    if (board.monsters?.mantikora) {
      board.monsters["behelt-nar"] = board.monsters.mantikora;
      delete board.monsters.mantikora;
    }
    if (board.selectedLoc === "oxenfurt") board.selectedLoc = "loc-ichaer";
    if (board.selectedLoc === "mantikora") board.selectedLoc = "behelt-nar";
    sanitizeMonstersUniqueTerrain(board);
    if (!board.pendingMonsterLevel) board.pendingMonsterLevel = "I";
    if (!Array.isArray(board.repClaim) || board.repClaim.length !== 5) {
      board.repClaim = [null, null, null, null, null];
    }
    const roster = Array.isArray(raw.roster) ? raw.roster.map((p) => {
      const copy = { ...p || {} };
      if (copy.locationId === "oxenfurt") copy.locationId = "loc-ichaer";
      if (copy.locationId === "mantikora") copy.locationId = "behelt-nar";
      if (copy.trails && typeof copy.trails === "object") {
        for (const t of Object.keys(copy.trails)) {
          const slot = copy.trails[t];
          if (slot?.locId === "oxenfurt") slot.locId = "loc-ichaer";
          if (slot?.locId === "mantikora") slot.locId = "behelt-nar";
        }
      }
      if (copy.locationId && !locByIdSafe(copy.locationId)) copy.locationId = null;
      if (copy.schoolId) copy.schoolId = canonicalSchoolId(copy.schoolId);
      return copy;
    }) : [];
    const views = /* @__PURE__ */ new Set([
      "home",
      "roster",
      "playerboard",
      "order",
      "deal",
      "setup",
      "board",
      "turn",
      "ref",
      "icons",
      "lexicon",
      "sources"
    ]);
    roster.forEach((p) => ensureCombatTrack(ensurePlayerTrack(p)));
    ensureReputationClaims(board, roster);
    const turnNumber = Math.max(1, Math.min(999, Number(raw.turnNumber) || 1));
    const setupIndex = Math.max(0, Number(raw.setupIndex) || 0);
    const playerBoardIndex = Math.max(0, Number(raw.playerBoardIndex) || 0);
    const view = views.has(raw.view) ? raw.view : "home";
    const adventureStarted = Boolean(
      raw.adventureStarted || view !== "home" && view !== "splash" || turnNumber > 1 || setupIndex > 0 || playerBoardIndex > 0 || Array.isArray(raw.orderDice) && raw.orderDice.length > 0
    );
    const savedAt = Number(raw.savedAt) || null;
    return {
      ...base,
      view,
      players,
      roster,
      activeIndex: Math.max(0, Number(raw.activeIndex) || 0),
      setupIndex,
      playerBoardIndex,
      turnNumber,
      adventureStarted,
      fightsSeen: Boolean(raw.fightsSeen),
      savedAt,
      turn,
      board,
      orderDice: Array.isArray(raw.orderDice) ? raw.orderDice.map(Number) : [],
      pokerLog: Array.isArray(raw.pokerLog) ? raw.pokerLog.map(String) : []
    };
  }
  function locByIdSafe(id) {
    return Boolean(locById(id));
  }
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      return normalizeState(raw);
    } catch {
      return defaultState();
    }
  }
  var saveTimer = null;
  var state4 = loadState();
  var bootGate = !state4.adventureStarted;
  function saveState4({ immediate = false } = {}) {
    if (bootGate) return;
    clearTimeout(saveTimer);
    const write = () => {
      try {
        if (state4.adventureStarted) state4.savedAt = Date.now();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state4));
      } catch {
      }
    };
    if (immediate) write();
    else saveTimer = setTimeout(write, 200);
  }
  function hasContinueSave2() {
    return Boolean(state4.adventureStarted);
  }
  function formatSavedAt(ts) {
    if (!ts) return "";
    try {
      return new Date(ts).toLocaleString("pl-PL", {
        dateStyle: "short",
        timeStyle: "short"
      });
    } catch {
      return "";
    }
  }
  function continueSummaryParts2() {
    if (!hasContinueSave2()) return null;
    const names = (state4.roster || []).slice(0, state4.players).map((p) => p?.name).filter(Boolean);
    const who = names.length ? names.join(" \xB7 ") : playersLabel(state4.players);
    const when = formatSavedAt(state4.savedAt);
    const bits = [
      playersLabel(state4.players),
      state4.turnNumber > 1 ? `tura ${state4.turnNumber}` : null,
      when ? `zapis ${when}` : null
    ].filter(Boolean);
    return { who, bits: bits.join(" \xB7 ") };
  }
  function splashSchoolMedallionsHtml2() {
    const schools = [
      ["wilk", "Wilk"],
      ["gryf", "Gryf"],
      ["niedzwiedz", "Nied\u017Awied\u017A"],
      ["kot", "Kot"],
      ["zmija", "\u017Bmija"],
      ["mantikora", "Mantikora"]
    ];
    return `
    <ul class="splash-medallions" aria-hidden="true">
      ${schools.map(
      ([id, label], i) => `
        <li class="splash-medal" style="--i:${i}">
          <span class="splash-medal-disc splash-medal-disc--${id}">
            <img class="school-art school-art--${id}" src="./img/schools/${id}.webp?v=11" alt="" width="96" height="96" decoding="async" />
          </span>
          <span>${label}</span>
        </li>`
    ).join("")}
    </ul>`;
  }
  var splashLeaving = false;
  function leaveSplashThen(next2) {
    if (splashLeaving) return;
    const root2 = appEl4.querySelector(".splash-screen");
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root2 || reduce) {
      next2();
      return;
    }
    splashLeaving = true;
    root2.classList.add("is-leaving");
    root2.querySelectorAll("button").forEach((btn) => {
      btn.disabled = true;
    });
    let finished = false;
    const finish2 = () => {
      if (finished) return;
      finished = true;
      splashLeaving = false;
      root2.removeEventListener("animationend", onEnd);
      next2();
    };
    const onEnd = (event) => {
      if (event.target !== root2) return;
      finish2();
    };
    root2.addEventListener("animationend", onEnd);
    window.setTimeout(finish2, 420);
  }
  function startNewAdventure2() {
    leaveSplashThen(() => {
      clearTimeout(saveTimer);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
      }
      Object.assign(state4, defaultState());
      state4.adventureStarted = true;
      state4.view = "home";
      state4.savedAt = Date.now();
      bootGate = false;
      saveState4({ immediate: true });
      render4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function continueAdventure2() {
    if (!hasContinueSave2() || splashLeaving) return;
    leaveSplashThen(() => {
      if (!state4.view || state4.view === "splash") state4.view = "home";
      bootGate = false;
      saveState4({ immediate: true });
      render4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  function goToTitle() {
    bootGate = true;
    clearTimeout(saveTimer);
    try {
      if (state4.adventureStarted) {
        state4.savedAt = Date.now();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state4));
      }
    } catch {
    }
    render4();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function ensureRoster2() {
    const n = state4.players;
    if (!Array.isArray(state4.roster)) state4.roster = [];
    if (!state4.board) state4.board = defaultBoard();
    while (state4.roster.length < n) {
      const i = state4.roster.length;
      const start = START_RESOURCES[n]?.[i] || { cards: 5, gold: 3 };
      const p = ensurePlayerTrack(
        {
          name: n === 1 ? "Ja" : `Gracz ${i + 1}`,
          schoolId: SCHOOLS[i % SCHOOLS.length].id
        },
        start.cards,
        start.gold
      );
      placeAtSchool(p, { force: true });
      p._prevSchoolId = p.schoolId;
      state4.roster.push(p);
    }
    if (state4.roster.length > n) state4.roster = state4.roster.slice(0, n);
    state4.roster.forEach((p, i) => {
      const start = START_RESOURCES[n]?.[i] || { cards: 5, gold: 3 };
      ensurePlayerTrack(p, start.cards, start.gold);
      ensureCombatTrack(p);
      if (!p.locationId) {
        placeAtSchool(p, { force: true });
        p._prevSchoolId = p.schoolId;
      }
    });
    if (state4.activeIndex >= n) state4.activeIndex = 0;
    if (state4.board.placePlayer >= n) state4.board.placePlayer = 0;
  }
  function applySchoolStarts2() {
    state4.roster.forEach((p) => {
      const schoolChanged = p._prevSchoolId && p._prevSchoolId !== p.schoolId;
      if (!p.locationId || schoolChanged) {
        placeAtSchool(p, { force: true });
      }
      p._prevSchoolId = p.schoolId;
    });
  }
  function schoolById4(id) {
    return SCHOOLS.find((s) => s.id === id) || SCHOOLS[0];
  }
  function activePlayer3() {
    ensureRoster2();
    return state4.roster[state4.activeIndex] || state4.roster[0];
  }
  function setPlayers2(n, { rerender = true } = {}) {
    if (state4.players === n && !rerender) return;
    state4.players = n;
    state4.setupIndex = 0;
    state4.activeIndex = 0;
    ensureRoster2();
    saveState4();
    if (rerender) render4();
  }
  var cameFromTurn = false;
  function go4(view, extras = {}, { direction = "forward", animate = true } = {}) {
    const apply = () => {
      if (view === "turn") cameFromTurn = true;
      else if (["home", "roster", "order", "deal", "setup", "playerboard"].includes(view)) cameFromTurn = false;
      state4.view = view;
      Object.assign(state4, extras);
      if (view !== "splash") state4.adventureStarted = true;
      saveState4({ immediate: true });
      render4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    if (!animate) {
      apply();
      return;
    }
    runScreenTransition(apply, { direction });
  }
  function goBack2(view, extras = {}) {
    go4(view, extras, { direction: "back" });
  }
  function transitionRender(mutate, { direction = "forward" } = {}) {
    runScreenTransition(() => {
      mutate();
      saveState4();
      render4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, { direction });
  }
  function viewCtx() {
    return { appEl: appEl4, shell: shell3, go: go4, isSolo: isSolo4, activePlayer: activePlayer3, escapeHtml: escapeHtml6, startNewAdventure: startNewAdventure2 };
  }
  var _lastRenderKey = null;
  function render4() {
    const key = `${state4.view}|${state4.turn?.phase || ""}|${state4.turn?.screen || ""}|${state4.setupIndex}|${state4.playerBoardIndex}|${bootGate ? 1 : 0}`;
    const same = key === _lastRenderKey && !bootGate;
    _lastRenderKey = key;
    if (!same) {
      renderCore();
      return;
    }
    const y = window.scrollY;
    const panel = document.querySelector(".board-panel, .turn-hud .th-body");
    const py = panel ? panel.scrollTop : 0;
    const root2 = document.documentElement;
    root2.classList.add("is-rerender");
    renderCore();
    window.scrollTo({ top: y, behavior: "instant" });
    const np = document.querySelector(".board-panel, .turn-hud .th-body");
    if (np && py) np.scrollTop = py;
    requestAnimationFrame(() => requestAnimationFrame(() => root2.classList.remove("is-rerender")));
  }
  function renderCore() {
    if (bootGate) {
      renderSplash();
      return;
    }
    ensureRoster2();
    if (state4.view === "home") renderHome();
    else if (state4.view === "roster") renderRoster();
    else if (state4.view === "playerboard") SKIP_PLAYER_BOARD_PREP ? finishPlayerBoardPrep() : renderPlayerBoard();
    else if (state4.view === "order") renderOrder();
    else if (state4.view === "deal") finishPlayerBoardPrep();
    else if (state4.view === "setup") renderSetup();
    else if (state4.view === "board") renderBoard();
    else if (state4.view === "turn") renderTurn();
    else if (state4.view === "ref") renderRef(viewCtx());
    else if (state4.view === "icons") renderIcons(viewCtx());
    else if (state4.view === "lexicon") renderLexicon(viewCtx());
    else if (state4.view === "sources") renderSources(viewCtx());
    else renderHome();
  }
  function schoolIcon(schoolId) {
    const fn = SCHOOL_ICON[schoolId] || ICO.specialty;
    return fn();
  }
  function playersLabel(n) {
    if (n === 1) return "Solo";
    return `${n} graczy`;
  }
  var doorClipSeq = 0;
  function exitDoorHtml() {
    const clipId = `wp-door-clip-${++doorClipSeq}`;
    return `<button type="button" class="wp-door-btn" id="to-title" title="Wr\xF3\u0107 do ekranu startowego" aria-label="Wyj\u015Bcie">
    <span class="wp-door" aria-hidden="true">
      <span class="wp-door-opening">
        <span class="wp-door-leaf">
          <svg viewBox="0 0 64 100" width="100%" height="100%" shape-rendering="geometricPrecision" focusable="false">
            <defs><clipPath id="${clipId}"><path d="M0,100 L0,32 A32,32 0 0,1 64,32 L64,100 Z"/></clipPath></defs>
            <g clip-path="url(#${clipId})">
              <rect width="64" height="100" fill="#5b3a29"/>
              <line x1="16" y1="0" x2="16" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <line x1="32" y1="0" x2="32" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <line x1="48" y1="0" x2="48" y2="100" stroke="#3a2217" stroke-width="1.5"/>
              <rect x="0" y="36" width="52" height="5" fill="#2d2f33"/>
              <rect x="0" y="74" width="52" height="5" fill="#2d2f33"/>
              <circle cx="8" cy="38.5" r="1.3" fill="#6b7078"/><circle cx="24" cy="38.5" r="1.3" fill="#6b7078"/><circle cx="44" cy="38.5" r="1.3" fill="#6b7078"/>
              <circle cx="8" cy="76.5" r="1.3" fill="#6b7078"/><circle cx="24" cy="76.5" r="1.3" fill="#6b7078"/><circle cx="44" cy="76.5" r="1.3" fill="#6b7078"/>
              <circle cx="49" cy="56" r="4" fill="#222" stroke="#555" stroke-width="1"/>
              <circle cx="49" cy="60" r="5" fill="none" stroke="#9aa0a6" stroke-width="2"/>
            </g>
            <path d="M0,100 L0,32 A32,32 0 0,1 64,32 L64,100 Z" fill="none" stroke="#2c1a11" stroke-width="2"/>
          </svg>
        </span>
      </span>
      <svg class="wp-door-frame" viewBox="0 0 96 120" width="100%" height="100%" focusable="false">
        <path d="M6,120 L6,46 A42,42 0 0,1 90,46 L90,120 L79,120 L79,46 A31,31 0 0,0 17,46 L17,120 Z" fill="#6e7075" stroke="#2c2d30" stroke-width="2"/>
        <line x1="6" y1="70" x2="17" y2="70" stroke="#2c2d30" stroke-width="1.5"/><line x1="6" y1="95" x2="17" y2="95" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="79" y1="70" x2="90" y2="70" stroke="#2c2d30" stroke-width="1.5"/><line x1="79" y1="95" x2="90" y2="95" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="48" y1="4" x2="48" y2="15" stroke="#2c2d30" stroke-width="1.5"/>
        <line x1="25" y1="12" x2="31" y2="21" stroke="#2c2d30" stroke-width="1.5"/><line x1="71" y1="12" x2="65" y2="21" stroke="#2c2d30" stroke-width="1.5"/>
        <rect x="2" y="113" width="92" height="7" rx="1" fill="#525459" stroke="#2c2d30" stroke-width="2"/>
      </svg>
    </span>
  </button>`;
  }
  function shell3(inner) {
    const scale = loadUiScale2();
    appEl4.innerHTML = `
    <header class="topbar">
      <div class="brand-row">
        <div class="brand">
          Wied\u017Amin: Stary \u015Awiat
          ${isSolo4() ? `<small>Solo</small>` : ""}
        </div>
        ${exitDoorHtml()}
      </div>
      <div class="top-actions">
        ${[
      ...state4.view !== "turn" && (cameFromTurn || state4.turnNumber > 1) && ["board", "ref", "icons", "lexicon", "sources"].includes(state4.view) ? [["turn", "Wr\xF3\u0107 do tury"]] : [],
      ["board", "St\xF3\u0142"]
    ].map(
      ([id, label]) => `<button class="btn btn-ghost ${state4.view === id ? "nav-active" : ""}" data-nav="${id}">${label}</button>`
    ).join("")}
        <div class="ui-scale" role="group" aria-label="Rozmiar tekstu">
          ${[
      ["sm", "A\u2212", "Mniejszy"],
      ["md", "A", "Domy\u015Blny"],
      ["lg", "A+", "Wi\u0119kszy"]
    ].map(
      ([id, label, title]) => `<button type="button" class="btn btn-ghost ${scale === id ? "nav-active" : ""}" data-ui-scale="${id}" title="${title}">${label}</button>`
    ).join("")}
        </div>
      </div>
    </header>
    ${inner}
    <p class="footer-note">Fanowski przewodnik</p>
  `;
    appEl4.querySelectorAll("[data-ui-scale]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyUiScale2(btn.getAttribute("data-ui-scale"));
        render4();
      });
    });
    const exitBtn = appEl4.querySelector("#to-title");
    exitBtn?.addEventListener("click", () => {
      if (exitBtn.classList.contains("is-open")) return;
      exitBtn.classList.add("is-open");
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduce) goToTitle();
      else setTimeout(goToTitle, 260);
    });
    appEl4.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        go4(btn.getAttribute("data-nav"));
      });
    });
  }
  function schoolArtSrc2(id) {
    return `./img/schools/${id}.webp?v=11`;
  }
  function playerBoardStepIndex(steps, stepId) {
    const i = steps.findIndex((s) => s.id === stepId);
    return i >= 0 ? i : Math.max(0, steps.length - 1);
  }
  function finishPlayerBoardPrep() {
    runScreenTransition(() => {
      applyStartResources(state4.roster, state4.players, { force: true });
      state4.setupIndex = 0;
      _setupEnterBoard = true;
      state4.view = "setup";
      saveState4({ immediate: true });
      render4();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, { direction: "forward" });
  }
  function renderPlayerBoard() {
    ensureRoster2();
    const steps = buildPlayerBoardSteps({ playerCount: state4.players, solo: isSolo4() });
    const index = Math.min(state4.playerBoardIndex, steps.length - 1);
    const step = steps[index];
    const isLast = index >= steps.length - 1;
    const isDeckStep = step.id === "deck";
    const isFigureStep = step.id === "figure-ring";
    const boardSrc = step.boardImg || PLAYER_BOARD_SCAN_SRC;
    const boardV = step.boardVer ?? 5;
    const overlaySrc = step.boardOverlayImg || "";
    const overlayV = step.boardOverlayVer ?? boardV;
    const overlayPulse = step.boardOverlayPulse !== false && Boolean(overlaySrc);
    const trophyStep = Boolean(step.schoolTrophyPrep);
    const actionDeckStep = Boolean(step.schoolActionDeckPrep);
    const figureStep = Boolean(step.figurePrep);
    const active = activePlayer3();
    const schoolId = canonicalSchoolId(active?.schoolId);
    const school = schoolById4(schoolId);
    const trophySc = trophyStep ? schoolTrophyPrepScenario(state4.players) : null;
    shell3(`
    <section class="panel player-board-screen" data-pb-focus="${escapeAttr2(step.focus)}" data-pb-step="${escapeAttr2(step.id || "")}">
      <div class="player-board-stack${step.minimal ? " player-board-stack--hero-mat" : trophyStep ? " player-board-stack--trophies" : actionDeckStep ? " player-board-stack--action-deck" : figureStep ? " player-board-stack--figure" : " player-board-stack--coach"}">
        <header class="player-board-head">
          <h1>Przygotuj planszetk\u0119</h1>
          <div class="home-hero-rule" aria-hidden="true"></div>
        </header>

        <div class="player-board-main">
          ${trophyStep ? playerBoardTrophyMainHtml({
      boardSrc,
      boardV,
      schoolId,
      playerCount: state4.players
    }) : actionDeckStep ? playerBoardActionDeckMainHtml({
      boardSrc,
      boardV
    }) : figureStep ? playerBoardFigureMainHtml({
      schoolId,
      schoolName: school.name,
      playerName: active?.name || "",
      playerSlot: state4.activeIndex + 1,
      solo: isSolo4()
    }) : `
          <div class="player-board-stage" data-focus="${escapeAttr2(step.focus)}" aria-live="polite">
            ${step.minimal ? "" : `<span class="player-board-focus" aria-hidden="true"></span>`}
            <figure class="player-board-scan" id="player-board-scan">
              <div class="player-board-scan__stack">
                <img
                  class="player-board-scan__img"
                  src="${boardSrc}?v=${boardV}"
                  alt=""
                  width="1024"
                  height="425"
                  loading="eager"
                  decoding="async"
                />
                ${overlaySrc ? `<img
                  class="player-board-scan__overlay${overlayPulse ? " player-board-scan__overlay--pulse" : ""}"
                  src="${overlaySrc}?v=${overlayV}"
                  alt=""
                  width="1024"
                  height="425"
                  loading="eager"
                  decoding="async"
                  aria-hidden="true"
                />` : ""}
              </div>
              ${step.boardCap ? `<figcaption class="player-board-scan__cap">${escapeHtml6(step.boardCap)}</figcaption>` : ""}
            </figure>
          </div>

          ${step.minimal ? "" : `<div class="player-board-step">
            <h2 class="player-board-step__title">${escapeHtml6(step.title)}</h2>
            <p class="player-board-step__body">${step.body}</p>
            ${step.hint ? `<p class="tip player-board-step__hint">${step.hint}</p>` : ""}
          </div>`}`}
        </div>

        <div class="actions flow-actions">
          <button type="button" class="btn btn-secondary" id="pb-prev">Wstecz</button>
          <button type="button" class="btn btn-primary" id="pb-next">Dalej</button>
        </div>
      </div>
    </section>
  `);
    const stackEl = appEl4.querySelector(".player-board-stack");
    const nextBtn = appEl4.querySelector("#pb-next");
    if (trophyStep && stackEl && trophySc) {
      bindSchoolTrophyStep(stackEl, { pickCount: trophySc.pickCount });
    }
    if (actionDeckStep && stackEl) {
      bindSchoolActionDeckStep(stackEl);
    }
    if (figureStep && stackEl) {
      bindPlayerBoardFigureStep(stackEl);
    }
    const scanFig = appEl4.querySelector("#player-board-scan");
    const scanImg = scanFig?.querySelector(".player-board-scan__img");
    if (scanFig && scanImg) {
      scanFig.classList.remove("is-missing");
      scanImg.addEventListener(
        "error",
        () => {
          scanFig.classList.add("is-missing");
        },
        { once: true }
      );
      const overlayImg = scanFig.querySelector(".player-board-scan__overlay");
      if (overlayImg) {
        overlayImg.addEventListener(
          "error",
          () => {
            overlayImg.remove();
          },
          { once: true }
        );
      }
    }
    appEl4.querySelector("#pb-prev").addEventListener("click", () => {
      if (isFigureStep) {
        goBack2("deal");
        return;
      }
      if (index === 0) {
        goBack2(isSolo4() ? "roster" : "order");
        return;
      }
      transitionRender(() => {
        state4.playerBoardIndex = index - 1;
      }, { direction: "back" });
    });
    appEl4.querySelector("#pb-next").addEventListener("click", () => {
      if (isDeckStep) {
        go4("deal");
        return;
      }
      if (isLast) {
        finishPlayerBoardPrep();
        return;
      }
      transitionRender(() => {
        state4.playerBoardIndex = index + 1;
      });
    });
  }
  function paintOrderItem(el, player) {
    const sid = player.schoolId || SCHOOLS[0].id;
    const medal3 = el.querySelector(".order-medal");
    if (medal3 && medal3.dataset.schoolId !== sid) {
      medal3.dataset.schoolId = sid;
      const img2 = medal3.querySelector("img");
      if (img2) {
        img2.draggable = false;
        if (img2.dataset.schoolId !== sid) {
          img2.dataset.schoolId = sid;
          img2.src = schoolArtSrc2(sid);
        }
      }
    }
    const nameEl = el.querySelector(".order-name");
    if (nameEl) nameEl.textContent = player.name || "";
    const schoolEl = el.querySelector(".order-school");
    if (schoolEl) schoolEl.textContent = schoolById4(sid).short;
  }
  function applyOrderRoster(list, nextRoster) {
    const items = [...list.querySelectorAll(".order-item")];
    const prevRoster = state4.roster;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const firsts = /* @__PURE__ */ new Map();
    const movers = [];
    for (let i = 0; i < items.length; i++) {
      const player = nextRoster[i];
      if (player === prevRoster[i]) continue;
      const fromIdx = prevRoster.indexOf(player);
      const fromMedal = fromIdx >= 0 ? items[fromIdx].querySelector(".order-medal") : null;
      if (fromMedal) firsts.set(player, fromMedal.getBoundingClientRect());
      movers.push({ el: items[i], player, i });
    }
    state4.roster = nextRoster;
    state4.orderDice = [];
    if (!movers.length) {
      saveState4();
      return;
    }
    const painted = movers.map(({ el, player }) => {
      el.classList.remove("dragging", "is-drop-target");
      el.classList.add("is-settling");
      paintOrderItem(el, player);
      return { el, player, medal: el.querySelector(".order-medal") };
    });
    saveState4();
    const reveal = (el, medal3) => {
      el.classList.remove("is-settling");
      if (medal3) {
        medal3.style.zIndex = "";
        medal3.style.willChange = "";
      }
    };
    if (reduce) {
      painted.forEach(({ el, medal: medal3 }) => reveal(el, medal3));
      return;
    }
    requestAnimationFrame(() => {
      const runs = [];
      for (const m of painted) {
        const f = firsts.get(m.player);
        if (!m.medal || !f) {
          reveal(m.el, m.medal);
          continue;
        }
        const last = m.medal.getBoundingClientRect();
        const dx = f.left - last.left;
        const dy = f.top - last.top;
        if (!dx && !dy) {
          reveal(m.el, m.medal);
          continue;
        }
        runs.push({ ...m, dx, dy });
      }
      for (const m of runs) {
        m.medal.getAnimations().forEach((a) => a.cancel());
        m.medal.style.willChange = "transform";
        m.medal.style.zIndex = "6";
        const anim = m.medal.animate(
          [
            { transform: `translate3d(${m.dx}px, ${m.dy}px, 0)` },
            { transform: "translate3d(0, 0, 0)" }
          ],
          { duration: 300, easing: "cubic-bezier(0.2, 0, 0, 1)" }
        );
        anim.finished.then(() => reveal(m.el, m.medal)).catch(() => reveal(m.el, m.medal));
      }
    });
  }
  var SKIP_PLAYER_BOARD_PREP = true;
  function renderOrder() {
    ensureRoster2();
    if (isSolo4()) {
      go4("playerboard");
      return;
    }
    shell3(`
    <section class="turn-hud start-hud order-screen">
      <div class="th-bar">
        <div class="th-who"><strong>Kto pierwszy?</strong></div>
        <button type="button" class="btn btn-secondary btn-roster-dice" id="order-dice" style="margin-left:auto" title="Wylosuj kolejno\u015B\u0107" aria-label="Wylosuj kolejno\u015B\u0107">${ICO.dice()} Losuj kolejno\u015B\u0107</button>
      </div>
      <p class="th-hint">Przeci\u0105gnij tarcz\u0119 szko\u0142y albo losuj. Pierwszy gracz wybiera teren drugiego potwora i przygotowuje si\u0119 ostatni.</p>
      <div class="th-body sh-center">
        <ul class="order-list sh-order" id="order-list" data-count="${state4.roster.length}" style="--order-cols:${state4.roster.length}">
          ${state4.roster.map((p, i) => {
      const res = startResourcesFor(state4.players, i);
      const sid = p.schoolId || SCHOOLS[0].id;
      return `
              <li class="order-item sh-order-item" data-idx="${i}">
                <span class="sh-order-pos">${i === 0 ? "Pierwszy" : i + 1}</span>
                <span class="order-medal sh-big-medal" data-school-id="${sid}" title="Przeci\u0105gnij albo dotknij tarczy, potem miejsca docelowego">
                  <img data-school-id="${sid}" src="${schoolArtSrc2(sid)}" alt="" decoding="async" draggable="false" />
                </span>
                <strong class="order-name">${escapeHtml6(p.name)}</strong>
                <span class="order-school">${escapeHtml6(schoolById4(sid).short)}</span>
                ${orderStartResourcesHtml(res.cards, res.gold, { cardHeight: 90, coinSize: 44 })}
              </li>`;
    }).join("")}
        </ul>
      </div>
      <div class="th-actions">
        <button type="button" class="btn btn-secondary" id="back-roster">Wstecz</button>
        <button type="button" class="btn btn-primary" id="confirm-order">Dalej</button>
      </div>
    </section>
  `);
    const list = appEl4.querySelector("#order-list");
    let selected = null;
    const clearMarks = () => list.querySelectorAll(".order-item").forEach((el) => el.classList.remove("is-drop-target", "dragging", "is-selected"));
    const moveTo = (from, to) => {
      if (from === null || from === to) return;
      const next2 = [...state4.roster];
      const [moved] = next2.splice(from, 1);
      next2.splice(to, 0, moved);
      selected = null;
      applyOrderRoster(list, next2);
    };
    const itemAt = (x, y) => document.elementFromPoint(x, y)?.closest?.(".order-item");
    list.addEventListener("dragstart", (e) => e.preventDefault());
    list.addEventListener("pointerdown", (e) => {
      const medal3 = e.target.closest?.(".order-medal");
      if (!medal3) return;
      const fromItem = medal3.closest(".order-item");
      const from = Number(fromItem.dataset.idx);
      const sx = e.clientX, sy = e.clientY;
      let ghost = null, moving = false;
      try {
        medal3.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      const onMove = (ev) => {
        if (!moving && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) {
          moving = true;
          fromItem.classList.add("dragging");
          ghost = medal3.cloneNode(true);
          ghost.style.cssText = "position:fixed;z-index:9999;pointer-events:none;opacity:.9;transform:translate(-50%,-50%);width:" + medal3.offsetWidth + "px";
          document.body.appendChild(ghost);
        }
        if (!moving) return;
        ev.preventDefault();
        ghost.style.left = ev.clientX + "px";
        ghost.style.top = ev.clientY + "px";
        const over = itemAt(ev.clientX, ev.clientY);
        list.querySelectorAll(".order-item.is-drop-target").forEach((el) => {
          if (el !== over) el.classList.remove("is-drop-target");
        });
        if (over && over !== fromItem) over.classList.add("is-drop-target");
      };
      const end = (ev, cancelled) => {
        medal3.removeEventListener("pointermove", onMove);
        medal3.removeEventListener("pointerup", onUp);
        medal3.removeEventListener("pointercancel", onCancel);
        ghost?.remove();
        const over = !cancelled && moving ? itemAt(ev.clientX, ev.clientY) : null;
        clearMarks();
        if (moving) {
          if (over) moveTo(from, Number(over.dataset.idx));
          return;
        }
        if (cancelled) return;
        if (selected === null) {
          selected = from;
          fromItem.classList.add("is-selected");
        } else if (selected === from) selected = null;
        else moveTo(selected, from);
      };
      const onUp = (ev) => end(ev, false);
      const onCancel = (ev) => end(ev, true);
      medal3.addEventListener("pointermove", onMove);
      medal3.addEventListener("pointerup", onUp);
      medal3.addEventListener("pointercancel", onCancel);
    });
    list.addEventListener("click", (e) => {
      if (selected === null || e.target.closest(".order-medal")) return;
      const item = e.target.closest(".order-item");
      if (item) moveTo(selected, Number(item.dataset.idx));
    });
    appEl4.querySelector("#order-dice")?.addEventListener("click", () => {
      const btn = appEl4.querySelector("#order-dice");
      if (btn) {
        btn.classList.remove("is-rolling");
        void btn.offsetWidth;
        btn.classList.add("is-rolling");
      }
      if (state4.roster.length < 2) return;
      const next2 = [...state4.roster];
      for (let i = next2.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next2[i], next2[j]] = [next2[j], next2[i]];
      }
      applyOrderRoster(list, next2);
    });
    appEl4.querySelector("#back-roster").addEventListener("click", () => {
      goBack2("roster");
    });
    appEl4.querySelector("#confirm-order").addEventListener("click", () => {
      state4.activeIndex = 0;
      state4.playerBoardIndex = 0;
      state4.orderDice = [];
      saveState4();
      go4("playerboard");
    });
  }
  function escapeAttr2(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  var _setupEnterBoard = false;
  var _setupEnterCoach = false;
  var _setupMainDeckPlaced = false;
  var _setupDeckCoachPhase = 0;
  var SETUP_DECK_COACH_LAST = 8;
  var _setupCoachRestored = false;
  var SETUP_CARD_TOKEN_TERRAINS = ["forest", "mountain", "water"];
  var _coachBindGen = 0;
  var _coachResizeAbort = null;
  var SETUP_POOL_ZERO_SLOTS = [12, 11, 10];
  var SETUP_POOL_ZERO_EXCHANGE_SLOT = 10;
  var SETUP_POOL_ZERO_DEAL_COSTS = [0, 0, 2];
  var SETUP_POOL_ZERO_FINAL_COSTS = [0, 0, 0];
  var SETUP_POOL_REST_SLOTS = [9, 8, 7];
  var SETUP_POOL_REST_DEAL_COSTS = [1, 2, 1];
  var SETUP_EXPLORE_DECKS = [
    { slot: 3, id: "city", name: "Miasta", art: "./img/explore/city.webp" },
    { slot: 4, id: "wilds", name: "Dzikie ost\u0119py", art: "./img/explore/wilds.webp" },
    { slot: 5, id: "events", name: "Zdarzenia", art: "./img/explore/events.webp" }
  ];
  var SETUP_EXPLORE_SLOTS = SETUP_EXPLORE_DECKS.map((d) => d.slot);
  var SETUP_PREP_BEFORE_MONSTERS = /* @__PURE__ */ new Set(["intro", "board", "action-deck"]);
  function leaveCoachThen(next2, { keepDeals = false } = {}) {
    const coach = appEl4.querySelector(".setup-coach");
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!coach || reduce) {
      next2();
      return;
    }
    if (coach.classList.contains("is-leaving")) {
      window.setTimeout(next2, keepDeals ? 160 : 280);
      return;
    }
    coach.classList.add("is-leaving");
    if (!keepDeals) {
      appEl4.querySelector(".setup-head h1")?.classList.add("is-title-leaving");
    }
    appEl4.querySelectorAll(
      ".map-card-slot.is-coach-target, .map-token-slot.is-coach-target, .map-monster-token.is-coach-target, .map-loc-token-stack.is-coach-target, .map-gold-bank.is-coach-target, .map-dice-tray.is-coach-target, .map-die-slot.is-coach-target, .map-node.is-coach-target"
    ).forEach((el) => {
      el.classList.add("is-coach-leaving");
    });
    if (!keepDeals) {
      appEl4.querySelectorAll(".setup-deal").forEach((el) => el.classList.add("is-leaving"));
    }
    window.setTimeout(next2, keepDeals ? 140 : 260);
  }
  function setPoolDealCardCost(card, cost) {
    const el = card?.querySelector(".setup-deal-card__cost");
    if (el) el.textContent = String(cost);
    card?.setAttribute("data-pool-cost", String(cost));
    const deal = Number(card?.getAttribute("data-deal"));
    const img2 = card?.querySelector(".setup-deal-card__face--action-front img");
    if (img2) {
      const src = commonActionCardFaceSrc(cost, deal);
      img2.src = `${src}?v=${COMMON_ACTION_DECK_ASSET_V}`;
    }
  }
  function mapBoardFaceBoundsEl(preview) {
    return preview.querySelector(".map-board-face") || preview.querySelector(".map-board-face-mist");
  }
  function syncZeroPoolPreviewToBoardFace(host, preview) {
    const mapWrap = preview.querySelector(".map-wrap");
    const face = mapBoardFaceBoundsEl(preview);
    if (!mapWrap || !face || !host) return;
    const faceBox = face.getBoundingClientRect();
    const wrapBox = mapWrap.getBoundingClientRect();
    host.style.left = `${faceBox.left - wrapBox.left}px`;
    host.style.top = `${faceBox.top - wrapBox.top}px`;
    host.style.width = `${faceBox.width}px`;
    host.style.height = `${faceBox.height}px`;
  }
  function ensureZeroPoolSlotPreviewHost(preview) {
    document.getElementById("setup-pool-slot-preview")?.remove();
    const mapWrap = preview.querySelector(".map-wrap") || preview;
    let host = mapWrap.querySelector("#setup-pool-slot-preview");
    if (!host) {
      mapWrap.insertAdjacentHTML(
        "beforeend",
        `<div id="setup-pool-slot-preview" class="setup-pool-slot-preview setup-pool-slot-preview--board-face" hidden>
        <div class="setup-pool-slot-preview__scrim" aria-hidden="true"></div>
        <div class="setup-pool-slot-preview__panel">
          <div class="setup-pool-slot-preview__body"></div>
        </div>
      </div>`
      );
      host = mapWrap.querySelector("#setup-pool-slot-preview");
    }
    return host;
  }
  function addZeroPoolSlotHitArea(slotG) {
    if (!slotG || slotG.querySelector(".map-card-slot-hit")) return;
    const well = slotG.querySelector(".map-card-slot-well");
    if (!well) return;
    const x = Number(well.getAttribute("x"));
    const y = Number(well.getAttribute("y"));
    const w = Number(well.getAttribute("width"));
    const h = Number(well.getAttribute("height"));
    if (![x, y, w, h].every(Number.isFinite)) return;
    const pad = 2.4;
    const hit = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    hit.setAttribute("class", "map-card-slot-hit");
    hit.setAttribute("x", String(x - pad));
    hit.setAttribute("y", String(y - pad));
    hit.setAttribute("width", String(w + pad * 2));
    hit.setAttribute("height", String(h + pad * 2));
    hit.setAttribute("fill", "rgba(0,0,0,0.001)");
    hit.setAttribute("pointer-events", "all");
    slotG.appendChild(hit);
  }
  function poolPreviewCardImg(cost, dealIndex) {
    const src = commonActionCardFaceSrc(cost, dealIndex);
    return `<img class="setup-pool-slot-preview__card" src="${src}?v=${COMMON_ACTION_DECK_ASSET_V}" alt="" decoding="async" />`;
  }
  var ZERO_POOL_PREVIEW_HIDE_MS = 420;
  function bindPoolSlotPreviews(preview, poolSlots, slotOrder, dealRootId, { renderBody, exchangeSlotId, signal, extraSlots = [] }) {
    const host = ensureZeroPoolSlotPreviewHost(preview);
    const body = host.querySelector(".setup-pool-slot-preview__body");
    const panel = host.querySelector(".setup-pool-slot-preview__panel");
    const dealRoot = preview.querySelector(dealRootId);
    let hideTimer = 0;
    let activeSlotId = null;
    const poolDealAnimating = () => Boolean(
      dealRoot?.classList.contains("is-flying") || dealRoot?.classList.contains("is-seating")
    );
    const hide = () => {
      if (poolDealAnimating() && host.dataset.previewPinned === "1") return;
      host.hidden = true;
      host.classList.remove("setup-pool-slot-preview--exchange");
      delete host.dataset.previewPinned;
      activeSlotId = null;
      [...poolSlots, ...extraSlots.map((e) => e.slot)].forEach((s) => s?.classList.remove("is-coach-pool-previewing"));
    };
    const cancelHide = () => {
      window.clearTimeout(hideTimer);
      hideTimer = 0;
    };
    const scheduleHide = () => {
      if (poolDealAnimating()) return;
      cancelHide();
      hideTimer = window.setTimeout(() => {
        if (poolDealAnimating()) return;
        hide();
      }, ZERO_POOL_PREVIEW_HIDE_MS);
    };
    const canOpenPreview = (fromEl) => {
      if (poolDealAnimating()) {
        return !host.hidden && Boolean(activeSlotId);
      }
      if (fromEl?.classList?.contains("setup-deal-card--pool") && !fromEl.classList.contains("is-settled")) {
        return false;
      }
      return true;
    };
    const show = (slotEl) => {
      const slotId = Number(slotEl.getAttribute("data-slot"));
      if (poolDealAnimating() && !host.hidden && activeSlotId === String(slotId)) {
        cancelHide();
        return;
      }
      if (poolDealAnimating() && host.hidden) return;
      host.classList.toggle(
        "setup-pool-slot-preview--exchange",
        exchangeSlotId != null && slotId === exchangeSlotId
      );
      const html = renderBody(slotId);
      if (!html) return;
      body.innerHTML = html;
      activeSlotId = String(slotId);
      [...poolSlots, ...extraSlots.map((e) => e.slot)].forEach((s) => s?.classList.remove("is-coach-pool-previewing"));
      slotEl.classList.add("is-coach-pool-previewing");
      host.hidden = false;
      host.dataset.previewPinned = "1";
      syncZeroPoolPreviewToBoardFace(host, preview);
      requestAnimationFrame(() => syncZeroPoolPreviewToBoardFace(host, preview));
    };
    const extraRootOf = (slotEl) => extraSlots.find((e) => e.slot === slotEl)?.rootSel || null;
    const cardRootFor = (slotEl) => {
      const sel = extraRootOf(slotEl);
      return sel ? preview.querySelector(sel) : dealRoot;
    };
    const pointerInSlotZone = (target, slotEl, dealIndex) => {
      if (!target) return false;
      if (slotEl.contains(target)) return true;
      const card = cardRootFor(slotEl)?.querySelector(`.setup-deal-card--pool[data-deal="${dealIndex}"]`);
      if (card?.contains(target)) return true;
      if (!host.hidden && activeSlotId === slotEl.getAttribute("data-slot") && host.contains(target)) {
        return true;
      }
      return false;
    };
    const armHover = (el, slotEl, dealIndex) => {
      if (!el) return;
      el.addEventListener(
        "pointerenter",
        () => {
          if (!canOpenPreview(el)) return;
          cancelHide();
          show(slotEl);
        },
        { signal }
      );
      el.addEventListener(
        "pointerleave",
        (e) => {
          if (poolDealAnimating()) {
            cancelHide();
            return;
          }
          if (el.classList?.contains("setup-deal-card--pool") && !el.classList.contains("is-settled")) {
            return;
          }
          if (pointerInSlotZone(e.relatedTarget, slotEl, dealIndex)) {
            cancelHide();
            return;
          }
          scheduleHide();
        },
        { signal }
      );
    };
    panel?.addEventListener(
      "pointerenter",
      () => {
        cancelHide();
      },
      { signal }
    );
    panel?.addEventListener(
      "pointerleave",
      (e) => {
        if (poolDealAnimating()) {
          cancelHide();
          return;
        }
        const allSlots = [...poolSlots, ...extraSlots.map((e2) => e2.slot)];
        const slotEl = allSlots.find((s) => s?.getAttribute("data-slot") === activeSlotId);
        const extra = extraSlots.find((e2) => e2.slot === slotEl);
        const dealIndex = extra ? extra.dealIndex : slotOrder.indexOf(Number(activeSlotId));
        if (slotEl && dealIndex >= 0 && pointerInSlotZone(e.relatedTarget, slotEl, dealIndex)) {
          cancelHide();
          return;
        }
        scheduleHide();
      },
      { signal }
    );
    if (signal.aborted) hide();
    else signal.addEventListener("abort", hide);
    if (dealRoot) {
      const onDealMotion = () => {
        if (poolDealAnimating()) {
          cancelHide();
          return;
        }
        if (!host.hidden && hideTimer) return;
      };
      const motionObs = new MutationObserver(onDealMotion);
      motionObs.observe(dealRoot, { attributes: true, attributeFilter: ["class"] });
      signal.addEventListener("abort", () => motionObs.disconnect());
    }
    const onLayout = () => {
      if (!host.hidden) syncZeroPoolPreviewToBoardFace(host, preview);
    };
    window.addEventListener("resize", onLayout, { passive: true, signal });
    const armSlot = (slot, dealIndex, root2) => {
      if (!slot) return;
      slot.classList.add("is-coach-pool-hover");
      addZeroPoolSlotHitArea(slot);
      const hit = slot.querySelector(".map-card-slot-hit");
      if (hit) armHover(hit, slot, dealIndex);
      const card = root2?.querySelector(`.setup-deal-card--pool[data-deal="${dealIndex}"]`);
      armHover(card, slot, dealIndex);
    };
    poolSlots.forEach((slot, dealIndex) => armSlot(slot, dealIndex, dealRoot));
    extraSlots.forEach((e) => armSlot(e.slot, e.dealIndex, preview.querySelector(e.rootSel)));
  }
  function zeroPoolPreviewBody(slotId) {
    if (slotId === SETUP_POOL_ZERO_EXCHANGE_SLOT) {
      return `
    <div class="setup-pool-slot-preview__exchange">
      <p class="setup-pool-slot-preview__exchange-title">Wymiana karty</p>
      <div class="setup-pool-slot-preview__pair">
        <div class="setup-pool-slot-preview__card-cell setup-pool-slot-preview__card-cell--reject">
          ${poolPreviewCardImg(2, 2)}
        </div>
        <span class="setup-pool-slot-preview__arrow" aria-hidden="true">\u2192</span>
        <div class="setup-pool-slot-preview__card-cell setup-pool-slot-preview__card-cell--keep">
          ${poolPreviewCardImg(0, 2)}
        </div>
      </div>
      <div class="setup-pool-slot-preview__tag-row">
        <span class="setup-pool-slot-preview__tag setup-pool-slot-preview__tag--reject">odrzucona \xB7 koszt 2</span>
        <span class="setup-pool-slot-preview__tag-gap" aria-hidden="true"></span>
        <span class="setup-pool-slot-preview__tag setup-pool-slot-preview__tag--keep">na polu \xB7 koszt 0</span>
      </div>
      <p class="setup-pool-slot-preview__note setup-pool-slot-preview__note--exchange">Karta wr\xF3ci\u0142a na stos i zosta\u0142a <strong>wymieniona</strong>, bo mia\u0142a <strong>koszt inny ni\u017C 0</strong>. Tu musi le\u017Ce\u0107 karta <strong>koszt 0</strong>.</p>
    </div>`;
    }
    if (slotId === 12) {
      return `
    <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(0, 0)}</div>
    <p class="setup-pool-slot-preview__note">Pierwsze pole od do\u0142u \u2014 karta <strong>koszt 0</strong>.</p>`;
    }
    if (slotId === 11) {
      return `
    <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(0, 1)}</div>
    <p class="setup-pool-slot-preview__note">Drugie pole od do\u0142u \u2014 karta <strong>koszt 0</strong>.</p>`;
    }
    return null;
  }
  function bindZeroPoolSlotPreviews(preview, zeroSlots, signal) {
    bindPoolSlotPreviews(preview, zeroSlots, SETUP_POOL_ZERO_SLOTS, "#setup-deal-zero", {
      exchangeSlotId: SETUP_POOL_ZERO_EXCHANGE_SLOT,
      signal,
      renderBody: zeroPoolPreviewBody
    });
  }
  var SETUP_POOL_REST_PREVIEW_NOTES = {
    9: "Czwarte pole od do\u0142u \u2014 karta z puli (<strong>dowolny koszt</strong>).",
    8: "Pi\u0105te pole od do\u0142u \u2014 karta z puli (<strong>dowolny koszt</strong>).",
    7: "Sz\xF3ste pole od do\u0142u \u2014 karta z puli (<strong>dowolny koszt</strong>)."
  };
  function bindRestPoolSlotPreviews(preview, restSlots, signal, zeroSlots = []) {
    bindPoolSlotPreviews(preview, restSlots, SETUP_POOL_REST_SLOTS, "#setup-deal-rest", {
      signal,
      exchangeSlotId: SETUP_POOL_ZERO_EXCHANGE_SLOT,
      extraSlots: zeroSlots.map((slot, dealIndex) => slot ? { slot, dealIndex, rootSel: "#setup-deal-zero" } : null).filter(Boolean),
      renderBody(slotId) {
        const zeroHtml = zeroPoolPreviewBody(slotId);
        if (zeroHtml) return zeroHtml;
        const dealIndex = SETUP_POOL_REST_SLOTS.indexOf(slotId);
        if (dealIndex < 0) return null;
        const cost = SETUP_POOL_REST_DEAL_COSTS[dealIndex];
        const note = SETUP_POOL_REST_PREVIEW_NOTES[slotId];
        if (!note) return null;
        return `
        <div class="setup-pool-slot-preview__single">${poolPreviewCardImg(cost, dealIndex)}</div>
        <p class="setup-pool-slot-preview__note">${note}</p>`;
      }
    });
  }
  function settleCoachDealRoot(root2) {
    if (!root2) return;
    root2.classList.add("is-ready", "is-settled-layer", "is-positioned");
    root2.classList.remove("is-leaving", "is-flying", "is-seating", "is-shuffling", "is-stacking");
    root2.querySelectorAll(".setup-deal-card").forEach((c) => {
      const horiz = c.classList.contains("setup-deal-card--pool");
      const explore = c.classList.contains("setup-deal-card--explore");
      c.classList.add("is-dealt", "is-flipped", "is-settled");
      if (explore) {
        c.classList.add("is-slot-horizontal", "is-revealed");
        c.querySelectorAll(".setup-deal-events-layer").forEach((l) => l.classList.add("is-placed"));
      }
      if (horiz) {
        c.classList.add("is-slot-horizontal");
        const i = Number(c.getAttribute("data-deal"));
        if (root2.id === "setup-deal-zero" && Number.isFinite(i)) {
          setPoolDealCardCost(c, SETUP_POOL_ZERO_FINAL_COSTS[i] ?? 0);
        }
      }
    });
    root2.querySelectorAll(
      ".setup-loc-token-chip, .setup-monster-token-chip, .setup-gold-chip, .setup-die-chip, .setup-area-card-chip, .setup-spawn-token-chip"
    ).forEach((c) => c.classList.add("is-dealt"));
    if (root2.id === "setup-deal-gold-dice") {
      root2.classList.add("is-revealed-svg");
    }
  }
  function coachDealBuilders() {
    return {
      1: () => `<div class="setup-deal setup-deal--zero" id="setup-deal-zero" data-slots="zero" aria-hidden="true">${setupDealCardsHtml(
        { costs: SETUP_POOL_ZERO_DEAL_COSTS, useCommonBack: true }
      )}</div>`,
      2: () => `<div class="setup-deal setup-deal--rest" id="setup-deal-rest" data-slots="rest" aria-hidden="true">${setupDealCardsHtml(
        { costs: SETUP_POOL_REST_DEAL_COSTS, useCommonBack: true }
      )}</div>`,
      3: () => setupExploreDecksHtml(),
      4: () => setupPotionTrophyDecksHtml({
        elixirArt: ELIXIR_BACK_ART.src,
        trophyArt: TROPHY_BACK_ART.src,
        elixirHint: ELIXIR_HINT,
        trophyHint: TROPHY_DECK_HINT
      }),
      7: () => setupLocFightHtml(),
      8: () => setupGoldDiceHtml(),
      9: () => setupAreaTokensOnCardsHtml()
    };
  }
  var COACH_DEAL_SELECTORS = {
    1: "#setup-deal-zero",
    2: "#setup-deal-rest",
    3: "#setup-deal-explore",
    4: "#setup-deal-potions",
    7: "#setup-deal-loc-fight",
    8: "#setup-deal-gold-dice",
    9: "#setup-deal-area-cards"
  };
  function startingMonsterLevels() {
    const n = state4.players || 1;
    if (n === 1) return ["I", "II", "III"];
    if (n === 2) return ["I", "I", "II"];
    return ["I", "I", "I"];
  }
  function liveMonsterRows() {
    return SETUP_CARD_TOKEN_TERRAINS.map((terrain, i) => {
      const cur = state4.board ? monsterOccupyingTerrain(state4.board, terrain) : null;
      if (!cur?.loc) return null;
      return { terrain, slot: i, idx: i, loc: cur.loc, level: cur.level || "I", src: `./img/terrain/${terrain}.png` };
    }).filter(Boolean);
  }
  function demoMonsterSetupRows() {
    const levels = startingMonsterLevels();
    return SETUP_CARD_TOKEN_TERRAINS.map((terrain, i) => {
      const opts = locationsForTerrain(terrain);
      const loc = opts[Math.min(1, Math.max(0, opts.length - 1))] || opts[0];
      return {
        terrain,
        slot: i,
        loc,
        level: levels[i] || "I",
        label: terrain === "forest" ? "Las" : terrain === "water" ? "Woda" : "G\xF3ry",
        src: `./img/terrain/${terrain}.png`
      };
    }).filter((r) => r.loc);
  }
  function ensureCoachSvgExtras(preview, phase) {
    const svg2 = preview.querySelector(".map-svg");
    if (!svg2) return;
    const united = svg2.querySelector(".map-board-united");
    const outline = svg2.querySelector(".map-board-outline");
    const addOutside = (html) => (outline || united)?.insertAdjacentHTML("beforebegin", html);
    if (phase >= 6 && !svg2.querySelector(".map-monster-stacks")) addOutside(monsterLevelStacksSvg());
    if (phase >= 7 && !svg2.querySelector(".map-loc-fight-setup")) addOutside(locationTokensAndFightDeckSvg());
    if (phase >= 8 && outline && !svg2.querySelector(".map-gold-dice-setup")) {
      outline.insertAdjacentHTML("beforebegin", goldBankAndDiceSvg());
    }
    if (phase < 8) svg2.querySelector(".map-gold-dice-setup")?.remove();
    if (phase < 7) svg2.querySelector(".map-loc-fight-setup")?.remove();
    if (phase < 6) svg2.querySelector(".map-monster-stacks")?.remove();
    if (phase >= 9 && !svg2.querySelector(".map-monster-stacks")) addOutside(monsterLevelStacksSvg());
    if (phase >= 9 && !svg2.querySelector(".map-loc-fight-setup")) addOutside(locationTokensAndFightDeckSvg());
  }
  function syncCoachScreenMods(phase) {
    const screen = appEl4.querySelector(".setup-screen");
    if (!screen) return;
    screen.classList.toggle("setup-screen--deal-zero", phase >= 1);
    screen.classList.toggle("setup-screen--explore-decks", phase >= 3);
    screen.classList.toggle("setup-screen--elixir-deck", phase >= 4);
    screen.classList.toggle("setup-screen--monster-stacks", phase >= 6);
    screen.classList.toggle("setup-screen--coach-spawn", phase >= 10);
    screen.classList.remove("setup-screen--enter-coach");
    const preview = appEl4.querySelector(".setup-board-preview--coach");
    if (!preview) return;
    preview.classList.toggle("setup-board-preview--deal", phase >= 1);
    preview.classList.toggle("setup-board-preview--explore", phase >= 3);
    preview.classList.toggle("setup-board-preview--elixir", phase >= 4);
    preview.classList.toggle("setup-board-preview--monsters", phase >= 6);
    preview.classList.toggle("setup-board-preview--spawn", phase >= 10);
    preview.dataset.coachPhase = String(phase);
  }
  function applyCoachPhaseDom(phase) {
    const preview = appEl4.querySelector(".setup-board-preview--coach");
    const coach = appEl4.querySelector("#setup-coach");
    if (!preview || !coach) return false;
    const copy = setupDeckCoachCopy(phase);
    const title = setupDeckCoachTitle(phase, "Wsp\xF3lna talia akcji");
    const h1 = appEl4.querySelector(".setup-head h1");
    if (h1) {
      h1.textContent = title;
      h1.classList.remove("is-title-leaving");
    }
    const kicker = coach.querySelector(".setup-coach-kicker");
    const text = coach.querySelector(".setup-coach-text");
    if (kicker) kicker.textContent = copy.kicker;
    if (text) text.innerHTML = copy.text;
    const sideTile = appEl4.querySelector("#setup-coach-side-tile");
    if (sideTile) {
      const sideKicker = sideTile.querySelector(".setup-coach-kicker");
      const sideText = sideTile.querySelector(".setup-coach-text");
      if (sideKicker) sideKicker.textContent = copy.kicker;
      if (sideText) sideText.innerHTML = copy.text;
    }
    coach.classList.remove("is-leaving");
    if (phase >= 1) {
      snapMainDeckToSlot(preview);
    }
    preview.querySelectorAll(
      ".is-coach-target, .is-coach-deck, .is-coach-filled, .is-coach-leaving"
    ).forEach((el) => {
      el.classList.remove(
        "is-coach-target",
        "is-coach-deck",
        "is-coach-filled",
        "is-coach-leaving",
        "is-coach-pool-hover"
      );
    });
    const builders = coachDealBuilders();
    Object.entries(COACH_DEAL_SELECTORS).forEach(([pStr, sel]) => {
      const p = Number(pStr);
      const el = preview.querySelector(sel);
      if (p > phase) {
        el?.remove();
        return;
      }
      if (!el && builders[p]) {
        preview.insertAdjacentHTML("beforeend", builders[p]());
      }
      const node = preview.querySelector(sel);
      if (!node) return;
      if (p < phase) settleCoachDealRoot(node);
      else {
        node.classList.remove("is-settled-layer", "is-positioned", "is-ready", "is-leaving");
        node.querySelectorAll(".setup-deal-card").forEach((c) => {
          const poolHoriz = c.classList.contains("setup-deal-card--pool");
          c.classList.remove(
            "is-dealt",
            "is-flipped",
            "is-settled",
            "is-landing",
            "is-seating"
          );
          if (!poolHoriz) {
            c.classList.remove("is-slot-horizontal");
          } else {
            c.classList.add("is-slot-horizontal");
          }
        });
        node.querySelectorAll(
          ".setup-loc-token-chip, .setup-monster-token-chip, .setup-gold-chip, .setup-die-chip, .setup-area-card-chip, .setup-spawn-token-chip"
        ).forEach((c) => c.classList.remove("is-dealt"));
      }
    });
    ensureCoachSvgExtras(preview, phase);
    syncCoachScreenMods(phase);
    bindSetupDeckCoach(phase);
    return true;
  }
  function softSetCoachPhase(phase) {
    if (phase < 0 || phase > SETUP_DECK_COACH_LAST) return false;
    if (!appEl4.querySelector(".setup-board-preview--coach")) return false;
    _setupDeckCoachPhase = phase;
    return applyCoachPhaseDom(phase);
  }
  function dealSettledClass(settled) {
    return settled ? " is-dealt is-flipped is-settled" : "";
  }
  function dealRootClass(settled) {
    return settled ? " is-ready is-settled-layer" : "";
  }
  function setupDeckCoachCopy(phase) {
    if (phase === 1) {
      return {
        kicker: "Koszt 0",
        text: `Odkrywajcie z talii, a\u017C znajdziecie <strong>3 karty o koszcie 0</strong>. Po\u0142\xF3\u017Ccie je na <strong>3 polach od do\u0142u</strong> prawej kolumny (przy dolnej kraw\u0119dzi), w losowej kolejno\u015Bci.`
      };
    }
    if (phase === 2) {
      return {
        kicker: "Pula \u2014 reszta",
        text: `Reszt\u0119 odkrytych <strong>wtasujcie z powrotem</strong> w tali\u0119. Potem odkryjcie <strong>kolejne 3 karty</strong> na pozosta\u0142e pola puli (bli\u017Cej talii).`
      };
    }
    if (phase === 3) {
      return {
        kicker: "Eksploracja",
        text: `Karty <strong>Miast</strong> i <strong>Dzikich ost\u0119p\xF3w</strong> potasujcie osobno. Karty <strong>Zdarze\u0144</strong> u\u0142\xF3\u017Ccie rosn\u0105co wed\u0142ug numer\xF3w.`
      };
    }
    if (phase === 4) {
      return {
        kicker: "Eliksiry i trofea",
        text: isSolo4() ? `Potasujcie karty <strong>eliksir\xF3w</strong> i po\u0142\xF3\u017Ccie zakryt\u0105 tali\u0119. Trofea atrybut\xF3w: we\u017A po 1 (4 karty), potasuj, <strong>wylosuj 1</strong> i po\u0142\xF3\u017C odkryt\u0105. Reszt\u0119 do pude\u0142ka.` : `Potasujcie karty <strong>eliksir\xF3w</strong> i po\u0142\xF3\u017Ccie zakryt\u0105 tali\u0119. Potem <strong>trofea atrybut\xF3w</strong> w zakrytym stosie (2\u20133 graczy: po 1 na atrybut; 4\u20135: wszystkie).`
      };
    }
    if (phase === 5) {
      return {
        kicker: "Trofea",
        text: isSolo4() ? `We\u017A po 1 trofeum atrybutu (4 karty), potasuj, <strong>wylosuj 1</strong> i po\u0142\xF3\u017C odkryt\u0105. Reszt\u0119 do pude\u0142ka.` : `Po\u0142\xF3\u017Ccie <strong>trofea atrybut\xF3w</strong> w zakrytym stosie (2\u20133 graczy: po 1 na atrybut; 4\u20135: wszystkie).`
      };
    }
    if (phase === 6) {
      return {
        kicker: "Potwory",
        text: `Karty potwor\xF3w po\u0142\xF3\u017Ccie <strong>pionowo</strong> nad flagami <strong>I / II / III</strong>. Obok ka\u017Cdego stosu \u2014 \u017Cetony (sze\u015Bciok\u0105t: <strong>I</strong> najmniejszy, <strong>III</strong> najwi\u0119kszy).`
      };
    }
    if (phase === 7) {
      return {
        kicker: "Obszary i walka",
        text: `<strong>\u017Betony obszar\xF3w</strong> (Location Tokens): 3 zakryte stosy \u2014 las / g\xF3ry / woda. <strong>Talia walki potwor\xF3w</strong> (Monster Fight Deck): potasujcie i po\u0142\xF3\u017Ccie zakryt\u0105.`
      };
    }
    if (phase === 8) {
      return {
        kicker: "Bank i ko\u015Bci",
        text: isSolo4() ? `Po lewej stronie planszy, u g\xF3ry, po\u0142\xF3\u017C <strong>1 zestaw 5 ko\u015Bci</strong>. Pod nimi \u2014 <strong>bank z\u0142ota</strong>.` : `Po lewej stronie planszy, u g\xF3ry \u2014 <strong>2 zestawy po 5 ko\u015Bci</strong>. Pod nimi wsp\xF3lny <strong>bank z\u0142ota</strong>.`
      };
    }
    if (phase === 9) {
      return {
        kicker: "\u017Betony na kartach",
        text: `Z ka\u017Cdego stosu obszar\xF3w wylosuj <strong>1 \u017Ceton</strong> i po\u0142\xF3\u017C na <strong>polu \u017Cetonu przy karcie</strong>. Od g\xF3ry: <strong>las</strong> \u2192 <strong>woda</strong> \u2192 <strong>g\xF3ry</strong> (jeden rodzaj na jedno pole).`
      };
    }
    if (phase === 10) {
      const n = state4.players || 1;
      let draw;
      if (n === 1) {
        draw = `Dobierz <strong>po 1 \u017Cetonie z I, II i III</strong> (zamiast 3\xD7 I).`;
      } else if (n === 2) {
        draw = `Dobierz <strong>2\xD7 poziom I</strong> + <strong>1\xD7 poziom II</strong>. Pierwszy gracz wybiera teren dla II.`;
      } else {
        draw = `Dobierz <strong>3 \u017Cetony poziomu I</strong> (losowo po 1 przy ka\u017Cdym \u017Cetonie obszaru).`;
      }
      return {
        kicker: "Potwory na start",
        text: `${draw} Odkryj \u2192 przenie\u015B \u017Ceton na obszar z \u017Cetonu obszaru \u2192 po\u0142\xF3\u017C pasuj\u0105c\u0105 <strong>kart\u0119 potwora</strong> na polu karty (od g\xF3ry: las / woda / g\xF3ry).`
      };
    }
    return {
      kicker: "Wsp\xF3lna talia akcji",
      text: `Przetasuj <strong>wsp\xF3lne karty akcji</strong> \u2014 <strong>${COMMON_ACTION_DECK_CARD_COUNT} kart</strong>. Nast\u0119pnie po\u0142\xF3\u017C je <strong>zakryte</strong> na odpowiednim polu.`
    };
  }
  function setupDeckCoachTitle(phase, fallback) {
    if (phase === 10) return "Potwory na planszy";
    if (phase === 9) return "\u017Betony obszaru przy kartach";
    if (phase === 8) return "Bank z\u0142ota i ko\u015Bci";
    if (phase === 7) return "\u017Betony obszar\xF3w i talia walki";
    if (phase === 6) return "Karty i \u017Cetony potwor\xF3w";
    if (phase === 5) return "Trofea atrybut\xF3w";
    if (phase === 4) return "Eliksiry i trofea";
    if (phase === 3) return "Zdarzenia i eksploracja";
    if (phase >= 1) return "Wsp\xF3lna talia akcji";
    return fallback;
  }
  function setupAreaTokensOnCardsHtml({ settled = false } = {}) {
    const rows = liveMonsterRows();
    const chipDone = settled ? " is-dealt" : "";
    return `
    <div class="setup-deal setup-deal--area-cards${dealRootClass(settled)}" id="setup-deal-area-cards" aria-hidden="true">
      ${rows.map(
      (r) => `
        <div class="setup-area-card-chip${chipDone}" data-terrain="${r.terrain}" data-deal-area="${r.idx}" data-slot-target="${r.slot}">
          <img src="${r.src}" alt="" decoding="async" />
          <span class="setup-area-card-chip__num">${r.loc.number}</span>
        </div>`
    ).join("")}
    </div>`;
  }
  function setupMonsterSpawnHtml({ settled = true } = {}) {
    const rows = liveMonsterRows();
    const cardDone = dealSettledClass(settled);
    return `
    <div class="setup-deal setup-deal--monster-spawn${dealRootClass(settled)}" id="setup-deal-monster-spawn" aria-hidden="true">
      ${rows.map((r) => {
      const lvl = r.level === "III" ? 3 : r.level === "II" ? 2 : 1;
      const ex = MONSTER_CARD_EXAMPLES[lvl];
      return `
        <div class="setup-deal-card setup-deal-card--spawn${cardDone}" data-deal="${r.idx}" data-terrain="${r.terrain}" data-slot-target="${r.slot}" data-monster-level="${r.level}" data-card-hint="${ex.hint}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--monster-back" aria-hidden="true"></div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--monster">
              ${deckArtImgHtml(cardArt(ex.art).src, cardArt(ex.art).fallback, "is-upright")}
            </div>
          </div>
        </div>`;
    }).join("")}
    </div>`;
  }
  function setupGoldDiceHtml({ settled = false } = {}) {
    const chipDone = settled ? " is-dealt" : "";
    const faces2 = DEMO_DIE_FACES;
    return `
    <div class="setup-deal setup-deal--gold-dice${dealRootClass(settled)}" id="setup-deal-gold-dice" aria-hidden="true">
      ${[0, 1, 2, 3, 4].map(
      (i) => `
        <div class="setup-gold-chip${chipDone}" data-gold="${i}" data-deal-gold="${i}" aria-hidden="true">
          <span class="setup-gold-chip__ring" aria-hidden="true"></span>
          <span class="setup-gold-chip__mark" aria-hidden="true">z\u0142</span>
        </div>`
    ).join("")}
      ${faces2.map(
      (face, i) => `
        <div class="setup-die-chip${chipDone}" data-die="${i}" data-deal-die="${i}" data-face="${face}">
          <span class="setup-die-chip__face" data-pips="${face}" aria-hidden="true">${dieFaceSvgHtml(face)}</span>
        </div>`
    ).join("")}
    </div>`;
  }
  function setupLocFightHtml({ settled = false } = {}) {
    const terrains = [
      { id: "forest", name: "Las", src: "./img/terrain/forest.png" },
      { id: "mountain", name: "G\xF3ry", src: "./img/terrain/mountain.png" },
      { id: "water", name: "Woda", src: "./img/terrain/water.png" }
    ];
    const chipDone = settled ? " is-dealt" : "";
    const cardDone = dealSettledClass(settled);
    return `
    <div class="setup-deal setup-deal--loc-fight${dealRootClass(settled)}" id="setup-deal-loc-fight" aria-hidden="true">
      ${terrains.map(
      (t, i) => `
        <div class="setup-loc-token-chip${chipDone}" data-terrain="${t.id}" data-deal-loc="${i}">
          ${[0, 1, 2, 3, 4, 5].map((k) => `<img class="setup-loc-token-chip__layer" style="--k:${k}" src="${t.src}" alt="" decoding="async" />`).join("")}
        </div>`
    ).join("")}
      <div class="setup-deal-card setup-deal-card--fight${cardDone}" data-deal="0" data-card-hint="Talia walki z potworami \u2014 le\u017Cy zakryta (czerwony rewers) przy potworach, w prawym g\xF3rnym rogu sto\u0142u.">
        <div class="setup-deal-fight-shuffle" aria-hidden="true">${[0, 1, 2, 3, 4].map((i) => `<div class="setup-deal-fight-shuffle__card" style="--stack-i:${i}"><img src="${cardArt("monster-back").src}" alt="" decoding="async" /></div>`).join("")}</div>
        <div class="setup-deal-card__inner">
          <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--fight-back" aria-hidden="true">
            ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
          </div>
          <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--fight">
            ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
          </div>
        </div>
      </div>
    </div>`;
  }
  var MONSTER_CARD_EXAMPLES = {
    1: { art: "monster-barghest", hint: "Barghest (poziom I, 11 zdrowia): Zanim gracz utworzy swoj\u0105 tali\u0119 wytrzyma\u0142o\u015Bci, obni\u017Ca sw\xF3j poziom tarczy o 1." },
    2: { art: "monster-bies", hint: "Bies (poziom II, 13 zdrowia): Podczas ca\u0142ej walki fioletowe karty Znak\xF3w ofensywnych nie maj\u0105 \u017Cadnego efektu. Gracz mo\u017Ce z nich korzysta\u0107, aby przed\u0142u\u017Cy\u0107 kombinacj\u0119." },
    3: { art: "monster-strzyga", hint: "Strzyga (poziom III, 18 zdrowia): Zanim gracz utworzy swoj\u0105 tali\u0119 wytrzyma\u0142o\u015Bci, obni\u017Ca sw\xF3j poziom tarczy o 1 za ka\u017Cd\u0105 kart\u0119, kt\xF3r\u0105 ma na r\u0119ce." }
  };
  function setupMonsterStacksHtml({ settled = false } = {}) {
    const cardDone = dealSettledClass(settled);
    const chipDone = settled ? " is-dealt" : "";
    return `
    <div class="setup-deal setup-deal--monsters${dealRootClass(settled)}" id="setup-deal-monsters" aria-hidden="true">
      ${[1, 2, 3].map(
      (lvl) => `
        <div class="setup-deal-card setup-deal-card--monster${cardDone}" data-deal="${lvl - 1}" data-monster-level="${lvl}" data-card-hint="${MONSTER_CARD_EXAMPLES[lvl].hint}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back setup-deal-card__face--monster-back" aria-hidden="true">
              ${deckArtImgHtml(cardArt("monster-back").src, cardArt("monster-back").fallback, "is-upright")}
            </div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--monster">
              ${deckArtImgHtml(cardArt(MONSTER_CARD_EXAMPLES[lvl].art).src, cardArt(MONSTER_CARD_EXAMPLES[lvl].art).fallback, "is-upright")}
            </div>
          </div>
        </div>
        <div class="setup-monster-token-chip${chipDone}" data-token-level="${lvl}" data-deal-token="${lvl - 1}">
          <span>${lvl === 3 ? "III" : lvl === 2 ? "II" : "I"}</span>
        </div>`
    ).join("")}
    </div>`;
  }
  function deckArtImgHtml(src, fallback, cls = "") {
    return `<img class="setup-deal-card__art-img ${cls}" src="${src}" data-art-fallback="${fallback}" alt="" decoding="async" draggable="false" />`;
  }
  var CARD_WEBP_AVAILABLE = /* @__PURE__ */ new Set(["elixir-back", "trophy-back", "monster-back", "monster-barghest", "monster-bies", "monster-strzyga"]);
  var cardArt = (name) => ({
    src: CARD_WEBP_AVAILABLE.has(name) ? `./img/cards/${name}.webp` : `./img/cards/${name}.svg`,
    fallback: `./img/cards/${name}.svg`
  });
  var ELIXIR_BACK_ART = cardArt("elixir-back");
  var TROPHY_BACK_ART = cardArt("trophy-back");
  var ELIXIR_HINT = "Karta eliksiru \u2014 wypijasz j\u0105 w walce. Eliksiry wypijasz \u0142\u0105cznie do wysoko\u015Bci swojej alchemii w ca\u0142ej walce. Mo\u017Cesz mie\u0107 maksymalnie 4 karty eliksir\xF3w.";
  var TROPHY_DECK_HINT = `Trofea atrybut\xF3w (poziom V) \u2014 ${ATTRIBUTE_TROPHIES.map((t) => `${t.name}: ${t.effect}`).join(" ")}`;
  function applyMainDeckLandedState(root2, { stackOnSlot = true } = {}) {
    if (!root2) return;
    const cards = [...root2.querySelectorAll(".setup-deal-card--main-deck")];
    cards.forEach((c, i) => {
      c.classList.add("is-dealt", "is-settled", "is-slot-horizontal");
      c.classList.remove("is-landing");
      if (stackOnSlot && i < cards.length - 1) c.classList.add("is-stack-hidden");
    });
    appEl4.querySelector(".setup-screen")?.classList.add("setup-screen--main-deck-settled");
    const preview = appEl4.querySelector(".setup-board-preview--coach");
    if (preview) unmountMainDeckToOverlay(preview, root2);
    if (!_setupMainDeckPlaced) {
      _setupMainDeckPlaced = true;
      queryActionDeckSlot2(appEl4)?.classList.add("is-coach-deck");
    }
  }
  function settleMainDeckRoot(root2) {
    if (!root2) return;
    root2.classList.add("is-ready", "is-settled-layer", "is-positioned", "is-idle");
    root2.classList.remove("is-leaving", "is-shuffling", "is-flying", "is-seating", "is-loop-out");
    applyMainDeckLandedState(root2);
  }
  function snapMainDeckToSlot(preview) {
    const dealRoot = preview?.querySelector("#setup-deal-main-deck");
    if (!dealRoot) return;
    delete dealRoot.dataset.enterRunning;
    dealRoot.classList.remove(
      "is-shuffling",
      "is-flying",
      "is-seating",
      "is-deck-entering",
      "is-deck-entered",
      "is-loop-out"
    );
    [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")].forEach((c) => {
      c.classList.remove("is-landing", "is-seating", "is-seated-visual");
    });
    if (_setupMainDeckPlaced) return;
    settleMainDeckRoot(dealRoot);
  }
  function resetMainDeckCycle(dealRoot, cards, { keepSvgSettled = false } = {}) {
    unmountMainDeckToOverlay(
      appEl4.querySelector(".setup-board-preview--coach"),
      dealRoot
    );
    if (!keepSvgSettled) {
      appEl4.querySelector(".setup-screen")?.classList.remove("setup-screen--main-deck-settled");
    }
    dealRoot.classList.remove(
      "is-settled-layer",
      "is-positioned",
      "is-seating",
      "is-flying",
      "is-shuffling",
      "is-loop-out",
      "is-deck-entering",
      "is-deck-entered"
    );
    cards.forEach((c) => {
      c.classList.remove(
        "is-dealt",
        "is-settled",
        "is-seated",
        "is-landing",
        "is-stack-hidden",
        "is-slot-horizontal",
        "is-seating",
        "is-seated-visual",
        "is-loop-out"
      );
    });
  }
  function setupMainDeckStackHtml({ settled = false } = {}) {
    const v = COMMON_ACTION_DECK_ASSET_V;
    const back2 = COMMON_ACTION_DECK_BACK_SRC;
    const cards = Array.from({ length: COMMON_ACTION_DECK_STACK_SIZE }, (_, i) => `
        <div class="setup-deal-card setup-deal-card--main-deck setup-deal-card--portrait${settled ? " is-dealt is-settled is-slot-horizontal" : ""}" data-deal="${i}" style="--stack-i: ${i}">
          <div class="setup-deal-card__inner setup-deal-card__inner--back-only">
            <div class="setup-deal-card__face setup-deal-card__face--scan setup-deal-card__face--portrait" aria-hidden="true">
              <img src="${back2}?v=${v}" alt="" decoding="async" />
            </div>
          </div>
        </div>`).join("");
    return `<div class="setup-deal setup-deal--main-deck${dealRootClass(settled)}${settled ? " is-positioned" : ""}" id="setup-deal-main-deck" aria-hidden="true">${cards}</div>`;
  }
  function setupDealCardsHtml({ costs, settled = false, useCommonBack = false } = {}) {
    const v = COMMON_ACTION_DECK_ASSET_V;
    const back2 = COMMON_ACTION_DECK_BACK_SRC;
    return costs.map(
      (cost, i) => {
        const face = commonActionCardFaceSrc(cost, i);
        return `
        <div class="setup-deal-card${useCommonBack ? " setup-deal-card--pool is-slot-horizontal" : ""}${settled ? useCommonBack ? " is-dealt is-flipped is-settled" : " is-dealt is-flipped is-settled" : ""}" data-deal="${i}" data-pool-cost="${cost}">
          <div class="setup-deal-card__inner">
            <div class="setup-deal-card__face setup-deal-card__face--back${useCommonBack ? " setup-deal-card__face--scan" : ""}" aria-hidden="true">${useCommonBack ? `<img src="${back2}?v=${v}" alt="" decoding="async" />` : ""}</div>
            <div class="setup-deal-card__face setup-deal-card__face--front setup-deal-card__face--action-front${useCommonBack ? " setup-deal-card__face--scan-front" : ""}">
              <img src="${face}?v=${v}" alt="" decoding="async" />
              <span class="setup-deal-card__cost visually-hidden">${cost}</span>
            </div>
          </div>
        </div>`;
      }
    ).join("");
  }
  function renderSetup() {
    const steps = buildSetupSteps(state4.players, state4.roster);
    const index = Math.min(state4.setupIndex, steps.length - 1);
    const step = steps[index];
    const pct2 = Math.round((index + 1) / steps.length * 100);
    if (String(step.id || "").startsWith("player") || step.id === "player-solo") {
      applyStartResources(state4.roster, state4.players, { force: false });
      const m = String(step.id).match(/player-(\d+)/);
      if (m) {
        const idx = Number(m[1]);
        const start = startResourcesFor(state4.players, idx);
        if (state4.roster[idx]) {
          state4.roster[idx].cards = start.cards;
          state4.roster[idx].gold = start.gold;
          state4.roster[idx].resourcesApplied = true;
        }
      }
      if (step.id === "player-solo" && state4.roster[0]) {
        state4.roster[0].cards = 5;
        state4.roster[0].gold = 3;
        state4.roster[0].resourcesApplied = true;
      }
    }
    if (step.id === "map-pawns") {
      (state4.roster || []).forEach((p) => {
        placeAtSchool(p, { force: true });
        p.reputation = 0;
      });
      ensureReputationClaims(state4.board, state4.roster);
    }
    const mapPawnsMain = step.id === "map-pawns" ? `
      <div class="setup-map-pawns-layout">
        ${mapPawnsPrepPanelHtml({ roster: state4.roster })}
        <div class="setup-map-embed setup-map-embed--pawns">
          <div class="setup-board-preview setup-board-preview--coach setup-board-preview--deal setup-board-preview--explore setup-board-preview--elixir setup-board-preview--monsters table-static setup-screen--deal-pool setup-screen--explore-decks setup-screen--elixir-deck setup-screen--monster-stacks setup-screen--main-deck-settled">
            ${mapSvgHtml(state4.board || defaultBoard(), state4.roster, {
      schoolById: schoolById4,
      setupPreview: true,
      setupMapPawns: true,
      setupCoachPhase: 9
    })}
            ${tableOverlayHtml2()}
          </div>
        </div>
      </div>` : "";
    const showBoardMap = step.id === "board" || step.id === "action-deck" || step.id === "map-pawns";
    const showDeckCoach = step.id === "action-deck";
    if (!showDeckCoach) {
      _setupDeckCoachPhase = 0;
      _setupMainDeckPlaced = false;
    }
    const monstersStep = step.id === "monsters";
    const coachLike = showDeckCoach || monstersStep;
    const coachPhase = monstersStep ? 9 : showDeckCoach ? _setupDeckCoachPhase : 0;
    const coachCopy = setupDeckCoachCopy(coachPhase);
    const coachTitle = monstersStep ? step.title : setupDeckCoachTitle(coachPhase, step.title);
    const dealActive = coachPhase >= 1;
    const exploreActive = coachPhase >= 3;
    const elixirActive = coachPhase >= 4;
    const trophyActive = coachPhase >= 5;
    const monsterActive = monstersStep;
    const monsterStacksVisible = coachPhase >= 6;
    const locFightActive = coachPhase >= 7;
    const goldDiceActive = coachPhase >= 8;
    const areaCardsActive = monstersStep;
    const monsterSpawnActive = monstersStep;
    const notchActive = elixirActive;
    const topActive = monsterStacksVisible;
    const boardPreview = showBoardMap || monstersStep ? `
      <div class="setup-board-preview${coachLike ? " setup-board-preview--coach" : ""}${dealActive ? " setup-board-preview--deal" : ""}${exploreActive ? " setup-board-preview--explore" : ""}${notchActive ? " setup-board-preview--elixir" : ""}${topActive ? " setup-board-preview--monsters" : ""}${monsterSpawnActive ? " setup-board-preview--spawn" : ""}${monstersStep ? " table-static" : ""}" ${coachLike ? "" : 'aria-hidden="true"'}>
        ${mapSvgHtml(state4.board || defaultBoard(), state4.roster, {
      schoolById: schoolById4,
      setupCoachPhase: coachLike ? coachPhase : null,
      setupPreview: showBoardMap || monstersStep
    })}
        ${coachLike ? `<div class="setup-coach" id="setup-coach" aria-live="polite">
                <div class="setup-coach-bubble" id="setup-coach-bubble" role="dialog" aria-label="Wskaz\xF3wka">
                  <p class="setup-coach-kicker">${coachCopy.kicker}</p>
                  <p class="setup-coach-text">${coachCopy.text}</p>
                </div>
                <div class="setup-coach-side-tile" id="setup-coach-side-tile" role="note" aria-label="Wskaz\xF3wka">
                  <p class="setup-coach-kicker">${coachCopy.kicker}</p>
                  <p class="setup-coach-text">${coachCopy.text}</p>
                </div>
                <svg class="setup-coach-arrow" id="setup-coach-arrow" aria-hidden="true"></svg>
              </div>
              ${setupMainDeckStackHtml({
      settled: coachPhase > 0 || _setupMainDeckPlaced || monstersStep
    })}
              ${coachPhase >= 1 ? `<div class="setup-deal setup-deal--zero${dealRootClass(coachPhase > 1)}" id="setup-deal-zero" data-slots="zero" aria-hidden="true">
                      ${setupDealCardsHtml({
      costs: coachPhase > 1 ? SETUP_POOL_ZERO_FINAL_COSTS : SETUP_POOL_ZERO_DEAL_COSTS,
      settled: coachPhase > 1,
      useCommonBack: true
    })}
                    </div>` : ""}
              ${coachPhase >= 2 ? `<div class="setup-deal setup-deal--rest${dealRootClass(coachPhase > 2)}" id="setup-deal-rest" data-slots="rest" aria-hidden="true">
                      ${setupDealCardsHtml({
      costs: SETUP_POOL_REST_DEAL_COSTS,
      settled: coachPhase > 2,
      useCommonBack: true
    })}
                    </div>` : ""}
              ${exploreActive ? setupExploreDecksHtml({ settled: coachPhase > 3 }) : ""}
              ${elixirActive ? setupPotionTrophyDecksHtml({ settled: coachPhase > 4, elixirArt: ELIXIR_BACK_ART.src, trophyArt: TROPHY_BACK_ART.src, elixirHint: ELIXIR_HINT, trophyHint: TROPHY_DECK_HINT }) : ""}
              ${monsterActive ? setupMonsterStacksHtml({ settled: false }) : ""}
              ${locFightActive ? setupLocFightHtml({ settled: coachPhase > 7 }) : ""}
              ${goldDiceActive ? setupGoldDiceHtml({ settled: coachPhase > 8 || _setupCoachRestored }) : ""}
              ${areaCardsActive ? setupAreaTokensOnCardsHtml({ settled: true }) : ""}
              ${monsterSpawnActive ? setupMonsterSpawnHtml({ settled: true }) : ""}` : ""}
      </div>` : "";
    const monsterMap = step.id === "monsters" ? `
      <div class="setup-monsters-grid">
        <div class="setup-map-embed">
          <h3>Oznacz potwory (numery z \u017Ceton\xF3w)</h3>
          <p class="lead">Dla lasu, g\xF3r i wody podaj numer obszaru z odkrytego \u017Cetonu \u2014 strza\u0142kami albo wpisz. Potem ustaw poziom.</p>
          ${boardPreview}
        </div>
        <div class="setup-monsters-panel-wrap">
          ${monstersPanelHtml(state4.board, state4.players || 1, state4.roster?.[0]?.name || "")}
        </div>
      </div>` : "";
    const enterBoard = step.id === "board" && _setupEnterBoard;
    if (enterBoard) _setupEnterBoard = false;
    const enterCoach = step.id === "action-deck" && _setupEnterCoach;
    if (enterCoach) _setupEnterCoach = false;
    const isPrepBeforeMonsters = SETUP_PREP_BEFORE_MONSTERS.has(step.id);
    const screenMods = [
      isPrepBeforeMonsters ? "setup-screen--prep" : "",
      step.id === "intro" ? "setup-screen--intro" : "",
      step.id === "board" ? "setup-screen--board-step" : "",
      step.id === "action-deck" ? "setup-screen--coach-flow" : "",
      showDeckCoach && coachPhase === 0 ? "setup-screen--coach-phase-0" : "",
      enterBoard ? "setup-screen--enter-board" : "",
      enterCoach ? "setup-screen--enter-coach" : "",
      showDeckCoach && (coachPhase > 0 || _setupMainDeckPlaced) || monstersStep ? "setup-screen--main-deck-settled" : "",
      dealActive ? "setup-screen--deal-pool" : "",
      coachPhase === 1 ? "setup-screen--deal-zero" : "",
      coachPhase >= 2 ? "setup-screen--deal-rest" : "",
      exploreActive ? "setup-screen--explore-decks" : "",
      notchActive ? "setup-screen--elixir-deck" : "",
      topActive ? "setup-screen--monster-stacks" : "",
      monsterSpawnActive ? "setup-screen--coach-spawn" : "",
      step.id === "monsters" ? "setup-screen--monsters" : "",
      step.id === "map-pawns" ? "setup-screen--map-pawns" : "",
      step.console ? "setup-screen--console" : ""
    ].filter(Boolean).join(" ");
    shell3(`
    <section class="panel setup-screen${screenMods ? ` ${screenMods}` : ""}">
      <div class="setup-stack">
        <header class="setup-head${isPrepBeforeMonsters ? " setup-head--prep-hero" : ""}">
          ${isPrepBeforeMonsters ? "" : `<div class="progress setup-progress">
            <div class="progress-bar"><span style="width:${pct2}%"></span></div>
          </div>`}
          <h1>${coachTitle}</h1>
          <div class="home-hero-rule" aria-hidden="true"></div>
        </header>

        <div class="setup-main${showBoardMap ? " setup-main--board" : ""}${step.id === "monsters" ? " setup-main--monsters" : ""}">
          ${showDeckCoach ? "" : step.id === "map-pawns" ? mapPawnsMain : String(step.body || "").trim() ? `<div class="step-body">${step.body}</div>` : ""}
          ${step.id === "map-pawns" || monstersStep ? "" : boardPreview}
          ${monsterMap}
        </div>

        <div class="actions flow-actions">
          <button type="button" class="btn btn-secondary" id="prev">Wstecz</button>
          ${step.nextMode === "turn" ? `<button type="button" class="btn btn-primary" id="to-turn">Dalej</button>` : `<button type="button" class="btn btn-primary" id="next">Dalej</button>`}
        </div>
      </div>
    </section>
  `);
    if (step.console) bindPlayerConsole(appEl4);
    if (step.id === "monsters") {
      bindMonsterPanelControls2();
      bindSetupMonsterMapClicks();
    }
    const prev = appEl4.querySelector("#prev");
    const next2 = appEl4.querySelector("#next");
    const toTurn = appEl4.querySelector("#to-turn");
    if (prev) {
      prev.addEventListener("click", () => {
        if (index === 0 && SKIP_PLAYER_BOARD_PREP) {
          goBack2(isSolo4() ? "roster" : "order");
          return;
        }
        if (index === 0) {
          const pbSteps = buildPlayerBoardSteps({ playerCount: state4.players, solo: isSolo4() });
          state4.playerBoardIndex = playerBoardStepIndex(pbSteps, "figure-ring");
          saveState4();
          goBack2("playerboard");
          return;
        }
        if (step.id === "action-deck" && _setupDeckCoachPhase > 0) {
          _setupCoachRestored = false;
          leaveCoachThen(
            () => {
              const prevPhase = _setupDeckCoachPhase === 7 ? 4 : _setupDeckCoachPhase - 1;
              if (!softSetCoachPhase(prevPhase)) {
                _setupDeckCoachPhase = prevPhase;
                render4();
              }
            },
            { keepDeals: true }
          );
          return;
        }
        const fromCoach = step.id === "action-deck" && steps[index - 1]?.id === "board";
        const backToCoachEnd = steps[index - 1]?.id === "action-deck";
        const after = () => {
          _setupDeckCoachPhase = backToCoachEnd ? SETUP_DECK_COACH_LAST : 0;
          _setupCoachRestored = backToCoachEnd;
          state4.setupIndex = index - 1;
        };
        const goPrevStep = () => transitionRender(after, { direction: "back" });
        if (fromCoach) leaveCoachThen(goPrevStep);
        else goPrevStep();
      });
    }
    if (next2) {
      next2.addEventListener("click", () => {
        if (step.id === "action-deck" && _setupDeckCoachPhase < SETUP_DECK_COACH_LAST) {
          _setupCoachRestored = false;
          leaveCoachThen(
            () => {
              const nextPhase = _setupDeckCoachPhase === 4 ? 7 : _setupDeckCoachPhase + 1;
              if (!softSetCoachPhase(nextPhase)) {
                _setupDeckCoachPhase = nextPhase;
                render4();
              }
            },
            { keepDeals: true }
          );
          return;
        }
        const toBoard = step.id === "intro";
        const toCoach = step.id === "board" && steps[index + 1]?.id === "action-deck";
        const after = () => {
          let nextIndex = Math.min(steps.length - 1, index + 1);
          if (step.id === "action-deck") {
            while (nextIndex < steps.length && ["potions", "attr-trophies", "events-explore", "locations", "gold-dice"].includes(
              steps[nextIndex]?.id
            )) {
              nextIndex += 1;
            }
            nextIndex = Math.min(steps.length - 1, nextIndex);
          }
          state4.setupIndex = nextIndex;
          if (toBoard) _setupEnterBoard = true;
          if (toCoach) {
            _setupDeckCoachPhase = 0;
            _setupEnterCoach = true;
            _setupMainDeckPlaced = false;
          }
          if (step.id === "action-deck") _setupDeckCoachPhase = 0;
        };
        if (toCoach) {
          after();
          saveState4();
          render4();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else transitionRender(after);
      });
    }
    if (toTurn) {
      toTurn.addEventListener("click", () => {
        applyStartResources(state4.roster, state4.players, { force: true });
        state4.roster.forEach((p) => {
          placeAtSchool(p, { force: true });
          p.reputation = 0;
        });
        ensureReputationClaims(state4.board, state4.roster);
        state4.activeIndex = 0;
        state4.turnNumber = 1;
        go4("turn", { turn: { phase: "hub", screen: "hub" } });
      });
    }
    if (showDeckCoach) {
      requestAnimationFrame(() => bindSetupDeckCoach(coachPhase));
    } else if (step.id === "map-pawns") {
      bindTableOverlay2();
    } else if (monstersStep) {
      requestAnimationFrame(() => bindSetupDeckCoach(9, { runPhase: 6 }));
    }
  }
  function bindSetupDeckCoach(phase = 0, { runPhase = null } = {}) {
    const hl = runPhase ?? phase;
    const preview = appEl4.querySelector(".setup-board-preview--coach");
    const bubble = appEl4.querySelector("#setup-coach-bubble");
    const arrow = appEl4.querySelector("#setup-coach-arrow");
    if (!preview || !bubble || !arrow) return;
    const bindGen = ++_coachBindGen;
    _coachResizeAbort?.abort();
    _coachResizeAbort = new AbortController();
    const deck = queryActionDeckSlot2(preview);
    const slotsOf = (ids) => ids.map((i) => preview.querySelector(`.map-card-slot[data-slot="${i}"]`)).filter(Boolean);
    const previewOrigin = () => {
      const root2 = preview.querySelector(".setup-deal");
      const r = (root2?.offsetParent ?? preview).getBoundingClientRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    };
    const zeroSlots = slotsOf(SETUP_POOL_ZERO_SLOTS);
    const restSlots = slotsOf(SETUP_POOL_REST_SLOTS);
    const exploreSlots = slotsOf(SETUP_EXPLORE_SLOTS);
    const elixirSlot = preview.querySelector('.map-card-slot[data-slot="elixir"]');
    const trophySlot = preview.querySelector('.map-card-slot[data-slot="trophy"]');
    const monsterCardSlots = [1, 2, 3].map((lvl) => preview.querySelector(`.map-card-slot[data-slot="monster-card-${lvl}"]`)).filter(Boolean);
    const monsterTokenSlots = [1, 2, 3].map((lvl) => preview.querySelector(`[data-slot="monster-token-${lvl}"]`)).filter(Boolean);
    const locTokenSlots = ["forest", "mountain", "water"].map((id) => preview.querySelector(`[data-slot="loc-token-${id}"]`)).filter(Boolean);
    const fightSlot = preview.querySelector('[data-slot="monster-fight"]');
    const goldBank = preview.querySelector('[data-slot="gold-bank"]');
    const diceTray = preview.querySelector('[data-slot="dice-tray"]');
    const dieSlots = [0, 1, 2, 3, 4].map((i) => preview.querySelector(`[data-slot="die-${i}"]`)).filter(Boolean);
    const cardTokenSlots = [0, 1, 2].map((i) => preview.querySelector(`[data-slot="card-token-${i}"]`)).filter(Boolean);
    const spawnCardSlots = [0, 1, 2].map((i) => preview.querySelector(`.map-card-slot[data-slot="${i}"]`)).filter(Boolean);
    const spawnLocNodes = demoMonsterSetupRows().map((r) => preview.querySelector(`.map-node[data-loc="${r.loc.id}"]`)).filter(Boolean);
    const highlight = hl === 10 ? [...spawnCardSlots, ...spawnLocNodes] : hl === 9 ? cardTokenSlots : hl === 8 ? [...goldBank ? [goldBank] : [], ...diceTray ? [diceTray] : [], ...dieSlots] : hl === 7 ? [...locTokenSlots, ...fightSlot ? [fightSlot] : []] : hl === 6 ? [...monsterCardSlots, ...monsterTokenSlots] : hl === 4 ? [elixirSlot, trophySlot].filter(Boolean) : hl === 3 ? exploreSlots : hl === 2 ? restSlots : hl === 1 ? zeroSlots : deck ? [deck] : [];
    if (!highlight.length) return;
    highlight.forEach((t) => t.classList.add("is-coach-target"));
    if (phase >= 1 && phase <= 2 && deck || _setupMainDeckPlaced) {
      deck?.classList.add("is-coach-deck");
    }
    if (phase >= 2) {
      zeroSlots.forEach((t) => t.classList.add("is-coach-filled"));
    }
    if (phase >= 3) {
      restSlots.forEach((t) => t.classList.add("is-coach-filled"));
    }
    const layoutCoachSideTile = () => {
      const tile2 = appEl4.querySelector("#setup-coach-side-tile");
      if (!tile2 || phase !== 0) return;
      const pr = previewOrigin();
      if (pr.width < 8) return;
      const mapFace = preview.querySelector(".map-board-face");
      const united = preview.querySelector(".map-board-united") || preview.querySelector(".map-svg");
      const board = united?.getBoundingClientRect();
      const mapTopRef = mapFace?.getBoundingClientRect() ?? board;
      if (!board || !mapTopRef) return;
      const gap = 10;
      const pad = 6;
      const boardRightInPreview = board.right - pr.left;
      const rightSpace = pr.width - pad - (boardRightInPreview + gap);
      const leftSpace = board.left - pr.left - gap - pad;
      const useLeft = rightSpace < 220 && leftSpace > rightSpace;
      const room = useLeft ? leftSpace : rightSpace;
      const remPx0 = parseFloat(getComputedStyle(document.documentElement).fontSize) || 20;
      const tileW = Math.max(148, Math.min(room, 24 * remPx0));
      const left = useLeft ? pad + Math.max(0, room - tileW) : boardRightInPreview + gap;
      const top = mapTopRef.top - pr.top;
      tile2.classList.toggle("is-narrow", tileW < 14 * remPx0);
      tile2.style.width = `${tileW}px`;
      tile2.style.left = `${left}px`;
      tile2.style.top = `${top}px`;
    };
    const placeBubble = (anchorEl) => {
      if (phase === 0) {
        layoutCoachSideTile();
        arrow.innerHTML = "";
        return null;
      }
      const pr = previewOrigin();
      const tr = anchorEl.getBoundingClientRect();
      if (pr.width < 8 || tr.width < 2) return null;
      const tx = tr.left + tr.width / 2 - pr.left;
      const ty = tr.top + tr.height / 2 - pr.top;
      const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 20;
      const bubbleW = phase === 10 ? Math.min(pr.width * 0.3, 15 * remPx) : Math.min(pr.width * 0.5, 22 * remPx);
      const cornerPhases = phase === 3 || phase === 4 || phase === 5 || phase === 6 || phase === 7 || phase === 8 || phase === 9 || phase === 10;
      let bx;
      let by;
      if (phase === 10) {
        bx = Math.max(12, pr.width - bubbleW - 10);
        by = Math.max(14, Math.min(pr.height * 0.28, Math.max(14, ty - 40)));
      } else if (phase === 9) {
        bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.48));
        by = Math.max(12, Math.min(pr.height * 0.36, ty - 20));
      } else if (phase === 8) {
        bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.42));
        by = Math.max(12, Math.min(pr.height * 0.38, ty + 36));
      } else if (phase === 6 || phase === 7) {
        bx = Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.34));
        by = Math.max(12, Math.min(pr.height * 0.42, ty + 48));
      } else if (phase === 4 || phase === 5) {
        bx = phase === 5 ? Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.28)) : Math.max(12, Math.min(pr.width - bubbleW - 12, pr.width * 0.58));
        by = Math.max(10, Math.min(pr.height * 0.22, ty - 170));
      } else if (phase === 3) {
        bx = Math.max(12, pr.width - bubbleW - 14);
        by = 14;
      } else {
        bx = Math.max(12, Math.min(pr.width * 0.4, tx - 160));
        by = Math.max(12, Math.min(pr.height - 150, ty - 48));
      }
      if (cornerPhases) bubble.style.width = `${bubbleW}px`;
      else bubble.style.width = "";
      bubble.style.left = `${bx}px`;
      bubble.style.top = `${by}px`;
      {
        const bh = bubble.getBoundingClientRect().height;
        if (by + bh > pr.height - 6) bubble.style.top = `${Math.max(4, pr.height - bh - 6)}px`;
      }
      const br = bubble.getBoundingClientRect();
      const x1 = phase === 10 ? br.left - pr.left : phase === 9 ? br.left + br.width * 0.35 - pr.left : phase === 8 ? br.left + br.width * 0.28 - pr.left : phase === 6 || phase === 7 ? br.left + br.width * 0.5 - pr.left : phase === 5 ? br.left + br.width * 0.35 - pr.left : phase === 4 ? br.left + br.width * 0.55 - pr.left : phase === 3 ? br.left + br.width * 0.2 - pr.left : br.left + br.width / 2 - pr.left;
      const y1 = phase === 10 ? br.top + br.height * 0.42 - pr.top : phase === 6 || phase === 7 || phase === 8 || phase === 9 ? br.top - pr.top : br.top + br.height - pr.top;
      const x2 = tx;
      const y2 = ty;
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - (cornerPhases ? 24 : 18);
      arrow.setAttribute("viewBox", `0 0 ${pr.width} ${pr.height}`);
      arrow.style.width = `${pr.width}px`;
      arrow.style.height = `${pr.height}px`;
      arrow.innerHTML = `
      <defs>
        <marker id="setup-coach-head" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#c4a14a"/>
        </marker>
      </defs>
      <path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#c4a14a" stroke-width="2.4" marker-end="url(#setup-coach-head)"/>
    `;
      return { pr, tx, ty };
    };
    const { mapWrap, positionRoot } = mountCoachOverlays(preview);
    const layoutMainDeck = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-main-deck");
      const pxRoot = positionRoot || mapWrap;
      if (!dealRoot || !deck || !pxRoot || !mapWrap) return;
      if (_setupMainDeckPlaced && dealRoot.classList.contains("is-settled-layer")) {
        return;
      }
      const origin = pxRoot.getBoundingClientRect();
      const svg2 = mapWrap.querySelector(".map-svg");
      const united = svg2?.querySelector(".map-board-united");
      const boardEl = united || svg2;
      const boardScreen = boardEl?.getBoundingClientRect();
      const svgAnchored = isMainDeckSvgAnchored(dealRoot);
      const foHost = dealRoot.parentElement?.classList?.contains("map-action-deck-fo-host") ? dealRoot.parentElement : null;
      const box = svgAnchored && foHost ? { left: 0, top: 0, width: foHost.clientWidth, height: foHost.clientHeight } : measureActionDeckLipBox(pxRoot, preview);
      if (!box || !svgAnchored && origin.width < 8 || box.width < 2 || !boardScreen?.width) return;
      const aspect = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
      const gap = 10;
      const pad = 6;
      const landW = box.width;
      const landH = box.height;
      const { fitRotW, fitRotH } = htmlCardFitVarsForLip(box);
      const x1 = svgAnchored ? 0 : box.left;
      const y1 = svgAnchored ? 0 : box.top;
      const mapFace = svg2?.querySelector(".map-board-face");
      const mapFaceScreen = mapFace?.getBoundingClientRect();
      const boardTop = boardScreen.top - origin.top;
      const boardLeft = boardScreen.left - origin.left;
      const boardH = boardScreen.height;
      const mapTopInLayer = mapFaceScreen ? mapFaceScreen.top - origin.top : boardTop;
      const mapH = mapFaceScreen?.height ?? boardH;
      const layerW = origin.width;
      let portraitH = Math.min(Math.max(156, mapH * 0.9), mapH - 6);
      portraitH = Math.min(portraitH, 300);
      let portraitW = portraitH * aspect;
      const maxStackW = Math.max(48, layerW - 2 * pad);
      if (portraitW > maxStackW) {
        portraitW = maxStackW;
        portraitH = portraitW / aspect;
      }
      const roomLeftOfBoard = boardLeft - gap - pad;
      let x0Base = pad;
      if (roomLeftOfBoard >= portraitW * 0.92) {
        x0Base = boardLeft - portraitW - gap;
      } else if (roomLeftOfBoard >= 40) {
        portraitW = Math.min(portraitW, roomLeftOfBoard);
        portraitH = portraitW / aspect;
        x0Base = boardLeft - portraitW - gap;
      }
      x0Base = Math.max(pad, Math.min(x0Base, layerW - portraitW - pad));
      const y0Base = mapTopInLayer;
      [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")].forEach((card, i) => {
        const fanX = i * 0.55;
        const fanY = i * -1.35;
        card.style.setProperty("--w", `${portraitW}px`);
        card.style.setProperty("--h", `${portraitH}px`);
        card.style.setProperty("--w1", `${landW}px`);
        card.style.setProperty("--h1", `${landH}px`);
        card.style.setProperty("--x0", `${x0Base + fanX}px`);
        card.style.setProperty("--y0", `${y0Base + fanY}px`);
        const enterShift = Math.max(0, Math.min(96, x0Base + fanX - 2));
        card.style.setProperty("--x-enter", `${x0Base + fanX - enterShift}px`);
        card.style.setProperty("--y-enter", `${y0Base + fanY + 14}px`);
        card.style.setProperty("--x1", `${x1}px`);
        card.style.setProperty("--y1", `${y1}px`);
        card.style.setProperty("--x1-fly", `${x1 + landW / 2 - portraitW / 2}px`);
        card.style.setProperty("--y1-fly", `${y1 + landH / 2 - portraitH / 2}px`);
        const seatScale = mainDeckSeatScaleForPortraitInLip(
          { width: landW, height: landH },
          portraitW,
          portraitH
        );
        card.style.setProperty("--seat-scale", `${seatScale}`);
        card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
        card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
        card.style.zIndex = String(24 + i);
      });
    };
    const sleep3 = (ms) => new Promise(
      (r) => window.setTimeout(() => {
        if (bindGen === _coachBindGen) r();
      }, ms)
    );
    const coachLater = (fn, ms) => window.setTimeout(() => {
      if (bindGen === _coachBindGen) fn();
    }, ms);
    const runMainDeckEnter = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-main-deck");
      if (!dealRoot) return;
      if (dealRoot.classList.contains("is-settled-layer") && _setupDeckCoachPhase !== 0) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        layoutMainDeck();
        settleMainDeckRoot(dealRoot);
        return;
      }
      if (dealRoot.dataset.enterRunning === "1") return;
      dealRoot.dataset.enterRunning = "1";
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card--main-deck")];
      const runShufflePass = () => new Promise((resolve) => {
        dealRoot.classList.remove("is-shuffling");
        void dealRoot.offsetWidth;
        dealRoot.classList.add("is-shuffling");
        window.setTimeout(resolve, 860);
      });
      const waitFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));
      const runFlyToSlot = () => new Promise((resolve) => {
        layoutMainDeck();
        dealRoot.classList.add("is-flying");
        cards.forEach(
          (c) => c.classList.remove("is-dealt", "is-settled", "is-landing", "is-stack-hidden", "is-slot-horizontal", "is-seating")
        );
        cards.forEach((card, i) => {
          coachLater(
            () => card.classList.add("is-dealt", "is-landing"),
            20 + i * 22
          );
        });
        coachLater(() => {
          layoutMainDeck();
          cards.forEach((c) => c.classList.remove("is-landing"));
          dealRoot.classList.remove("is-flying");
          resolve();
        }, 800);
      });
      const runSeatOnSlot = () => new Promise((resolve) => {
        const reduceSeat = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        layoutMainDeck();
        const topCard = cards[cards.length - 1];
        if (!topCard) {
          resolve();
          return;
        }
        cards.forEach((c) => {
          if (c !== topCard) c.classList.add("is-stack-hidden");
        });
        if (reduceSeat) {
          resolve();
          return;
        }
        dealRoot.classList.add("is-seating");
        void topCard.offsetWidth;
        requestAnimationFrame(() => {
          topCard.classList.add("is-seating");
        });
        coachLater(() => {
          dealRoot.classList.remove("is-seating");
          topCard.classList.remove("is-seating");
          topCard.classList.add("is-seated-visual");
          resolve();
        }, 760);
      });
      const prepareDeckFromLeft = () => new Promise((resolve) => {
        const screen = appEl4.querySelector(".setup-screen");
        resetMainDeckCycle(dealRoot, cards, { keepSvgSettled: true });
        layoutMainDeck();
        dealRoot.classList.add("is-idle", "is-ready", "is-deck-entering");
        dealRoot.classList.remove("is-deck-entered");
        void dealRoot.offsetWidth;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            screen?.classList.remove("setup-screen--main-deck-settled");
            dealRoot.classList.add("is-deck-entered");
            coachLater(() => {
              dealRoot.classList.remove("is-deck-entering", "is-deck-entered");
              resolve();
            }, 720);
          });
        });
      });
      (async () => {
        try {
          dealRoot.classList.remove("is-settled-layer", "is-positioned");
          if (bindGen === _coachBindGen && _setupDeckCoachPhase === 0) {
            await prepareDeckFromLeft();
            await waitFrame();
            for (let pass = 0; pass < 3; pass++) {
              if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== 0) break;
              await runShufflePass();
            }
            if (bindGen === _coachBindGen && _setupDeckCoachPhase === 0) {
              dealRoot.classList.remove("is-shuffling");
              await runFlyToSlot();
              await runSeatOnSlot();
              await waitFrame();
              applyMainDeckLandedState(dealRoot);
            }
          }
        } finally {
          delete dealRoot.dataset.enterRunning;
          if (bindGen !== _coachBindGen) return;
          if (_setupDeckCoachPhase === 0) {
            layoutMainDeck();
            settleMainDeckRoot(dealRoot);
          } else if (!_setupMainDeckPlaced) {
            layoutMainDeck();
            snapMainDeckToSlot(preview);
          }
        }
      })();
    };
    const layoutPoolGroup = (dealRoot, targetSlots) => {
      if (!dealRoot || !deck || !targetSlots.length || !positionRoot) return;
      const deckBox = measureActionDeckLipBox(positionRoot, preview) || measureSlotBoxInLayer(positionRoot, deck, { metric: "lip" });
      if (!deckBox?.width) return;
      [...dealRoot.querySelectorAll(".setup-deal-card--pool")].forEach((card, i) => {
        const slot = targetSlots[i];
        if (!slot) return;
        const slotBox = measureSlotBoxInLayer(positionRoot, slot, { metric: "lip" });
        if (!slotBox?.width) return;
        let landW = slotBox.width;
        let landH = slotBox.height;
        let deckW = deckBox.width;
        let deckH = deckBox.height;
        if (landH > landW) [landW, landH] = [landH, landW];
        if (deckH > deckW) [deckW, deckH] = [deckH, deckW];
        const slotFit = cardFitInLipRect({ x: 0, y: 0, w: landW, h: landH });
        const portraitW = slotFit.unrotated.w;
        const portraitH = slotFit.unrotated.h;
        const fanX = i * 1.2;
        const fanY = i * -0.9;
        const x0 = deckBox.left + (deckW - landW) / 2 + fanX;
        const y0 = deckBox.top + (deckH - landH) / 2 + fanY;
        const x1 = slotBox.left;
        const y1 = slotBox.top;
        const x1Fly = slotBox.left;
        const y1Fly = slotBox.top;
        const seatScale = mainDeckSeatScaleForPortraitInLip(
          { width: landW, height: landH },
          portraitW,
          portraitH
        );
        const { fitRotW, fitRotH } = htmlCardFitVarsForLip({ width: landW, height: landH });
        card.style.setProperty("--w", `${landW}px`);
        card.style.setProperty("--h", `${landH}px`);
        card.style.setProperty("--w1", `${landW}px`);
        card.style.setProperty("--h1", `${landH}px`);
        card.style.setProperty("--x0", `${x0}px`);
        card.style.setProperty("--y0", `${y0}px`);
        card.style.setProperty("--x1", `${x1}px`);
        card.style.setProperty("--y1", `${y1}px`);
        card.style.setProperty("--x1-fly", `${x1Fly}px`);
        card.style.setProperty("--y1-fly", `${y1Fly}px`);
        card.style.setProperty("--seat-scale", `${seatScale}`);
        card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
        card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
        card.style.zIndex = String(32 + i);
      });
    };
    const dealOneZeroPoolCard = async (dealRoot, card) => {
      dealRoot.classList.add("is-flying");
      card.classList.add("is-dealt", "is-landing");
      await sleep3(540);
      dealRoot.classList.remove("is-flying");
      card.classList.remove("is-landing");
      card.classList.add("is-flipped");
      await sleep3(480);
      card.classList.add("is-settled");
      await sleep3(80);
    };
    const returnZeroPoolCardToDeck = async (dealRoot, card, { keepFaceRevealed = false } = {}) => {
      if (!keepFaceRevealed) {
        card.classList.remove("is-flipped");
        await sleep3(480);
      }
      card.classList.remove("is-dealt", "is-settled", "is-landing");
      layoutPoolGroup(dealRoot, zeroSlots);
      card.style.zIndex = "44";
      dealRoot.classList.add("is-flying");
      await sleep3(540);
      dealRoot.classList.remove("is-flying");
      card.style.zIndex = "";
      await sleep3(80);
    };
    const runZeroPoolRejectThird = async (dealRoot, card) => {
      await returnZeroPoolCardToDeck(dealRoot, card, { keepFaceRevealed: true });
      if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== 1) return;
      card.classList.remove("is-flipped");
      await sleep3(480);
      setPoolDealCardCost(card, 0);
      await sleep3(220);
      layoutPoolGroup(dealRoot, zeroSlots);
      await dealOneZeroPoolCard(dealRoot, card);
    };
    const resetPoolDealCycle = (dealRoot, targetSlots, dealCosts) => {
      dealRoot.classList.remove("is-settled-layer", "is-positioned", "is-flying", "is-seating");
      dealRoot.classList.add("is-ready");
      [...dealRoot.querySelectorAll(".setup-deal-card--pool")].forEach((c, i) => {
        c.classList.remove(
          "is-dealt",
          "is-flipped",
          "is-settled",
          "is-landing",
          "is-seating"
        );
        c.classList.add("is-slot-horizontal");
        c.style.zIndex = "";
        setPoolDealCardCost(c, dealCosts[i] ?? 0);
      });
      layoutPoolGroup(dealRoot, targetSlots);
    };
    const runPoolDealRound = async (dealRoot, targetSlots, coachPhaseNum, { rejectThird = false } = {}) => {
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card--pool")];
      for (let i = 0; i < cards.length; i++) {
        if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) return;
        const card = cards[i];
        layoutPoolGroup(dealRoot, targetSlots);
        await dealOneZeroPoolCard(dealRoot, card);
        if (rejectThird && i === 2) {
          await runZeroPoolRejectThird(dealRoot, card);
        }
      }
    };
    let poolDealLoopBusy = false;
    const runCoachPoolDealLoop = ({
      rootId,
      targetSlots,
      dealCosts,
      finalCosts,
      coachPhaseNum,
      rejectThird = false
    }) => {
      const dealRoot = appEl4.querySelector(rootId);
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card--pool")];
      cards.forEach((c) => c.classList.add("is-slot-horizontal"));
      layoutPoolGroup(dealRoot, targetSlots);
      if (reduce) {
        cards.forEach((c, i) => {
          setPoolDealCardCost(c, (finalCosts ?? dealCosts)[i] ?? 0);
          c.classList.add("is-dealt", "is-flipped", "is-settled");
        });
        dealRoot.classList.add("is-ready", "is-settled-layer", "is-positioned");
        return;
      }
      if (!cards.length) return;
      if (poolDealLoopBusy) return;
      poolDealLoopBusy = true;
      dealRoot.classList.add("is-ready");
      dealRoot.classList.remove("is-settled-layer", "is-flying", "is-seating");
      (async () => {
        try {
          const motionOk = !(typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          const pauseBeforeDeckReset = motionOk ? 520 : 0;
          const pauseAfterCardsOnDeck = motionOk ? 720 : 0;
          while (bindGen === _coachBindGen && _setupDeckCoachPhase === coachPhaseNum) {
            const root2 = appEl4.querySelector(rootId);
            if (!root2 || root2.classList.contains("is-settled-layer")) break;
            await runPoolDealRound(root2, targetSlots, coachPhaseNum, { rejectThird });
            if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) break;
            if (pauseBeforeDeckReset > 0) await sleep3(pauseBeforeDeckReset);
            if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== coachPhaseNum) break;
            resetPoolDealCycle(root2, targetSlots, dealCosts);
            if (pauseAfterCardsOnDeck > 0) await sleep3(pauseAfterCardsOnDeck);
          }
        } finally {
          poolDealLoopBusy = false;
          if (_setupDeckCoachPhase > coachPhaseNum) settleCoachDealRoot(appEl4.querySelector(rootId));
        }
      })();
    };
    const runZeroPoolDeal = () => runCoachPoolDealLoop({
      rootId: "#setup-deal-zero",
      targetSlots: zeroSlots,
      dealCosts: SETUP_POOL_ZERO_DEAL_COSTS,
      finalCosts: SETUP_POOL_ZERO_FINAL_COSTS,
      coachPhaseNum: 1,
      rejectThird: true
    });
    const runRestPoolDeal = () => runCoachPoolDealLoop({
      rootId: "#setup-deal-rest",
      targetSlots: restSlots,
      dealCosts: SETUP_POOL_REST_DEAL_COSTS,
      coachPhaseNum: 2,
      rejectThird: false
    });
    const slotForExploreCard = (card) => {
      const rawId = card.getAttribute("data-slot-target");
      if (rawId === "elixir") return elixirSlot;
      if (rawId === "trophy") return trophySlot;
      const id = Number(rawId);
      return exploreSlots.find((s) => Number(s?.getAttribute("data-slot")) === id) || null;
    };
    const layoutExploreGroup = (dealRoot) => {
      if (!dealRoot || !positionRoot) return;
      const pad = coachLeftShufflePadBox(positionRoot, preview);
      if (!pad) return;
      const { portraitW, portraitH, x0Base, y0Base } = pad;
      [...dealRoot.querySelectorAll(".setup-deal-card--explore")].forEach((card, i) => {
        const slot = slotForExploreCard(card);
        if (!slot) return;
        const slotBox = measureSlotBoxInLayer(positionRoot, slot, { metric: "lip" });
        if (!slotBox?.width) return;
        let landW = slotBox.width;
        let landH = slotBox.height;
        if (landH > landW) [landW, landH] = [landH, landW];
        const slotFit = cardFitInLipRect({ x: 0, y: 0, w: landW, h: landH });
        const lipPortraitW = slotFit.unrotated.w;
        const lipPortraitH = slotFit.unrotated.h;
        const fanX = 0.55;
        const fanY = -1.35;
        const x1 = slotBox.left;
        const y1 = slotBox.top;
        const seatScale = mainDeckSeatScaleForPortraitInLip(
          { width: landW, height: landH },
          portraitW,
          portraitH
        );
        const { fitRotW, fitRotH } = htmlCardFitVarsForLip({ width: landW, height: landH });
        card.style.setProperty("--w", `${portraitW}px`);
        card.style.setProperty("--h", `${portraitH}px`);
        card.style.setProperty("--w1", `${landW}px`);
        card.style.setProperty("--h1", `${landH}px`);
        card.style.setProperty("--x0", `${x0Base + fanX}px`);
        card.style.setProperty("--y0", `${y0Base + fanY}px`);
        const enterShift = Math.max(0, Math.min(96, x0Base + fanX - 2));
        card.style.setProperty("--x-enter", `${x0Base + fanX - enterShift}px`);
        card.style.setProperty("--y-enter", `${y0Base + fanY + 14}px`);
        card.style.setProperty("--x1", `${x1}px`);
        card.style.setProperty("--y1", `${y1}px`);
        card.style.setProperty("--x1-fly", `${x1 + landW / 2 - portraitW / 2}px`);
        card.style.setProperty("--y1-fly", `${y1 + landH / 2 - portraitH / 2}px`);
        card.style.setProperty("--seat-scale", `${seatScale}`);
        card.style.setProperty("--fit-rot-w", `${fitRotW}px`);
        card.style.setProperty("--fit-rot-h", `${fitRotH}px`);
        card.style.setProperty("--lip-fit-w", `${lipPortraitW}px`);
        card.style.setProperty("--lip-fit-h", `${lipPortraitH}px`);
        const dealIndex = Number(card.getAttribute("data-deal"));
        const isSettled = card.classList.contains("is-settled");
        const isActive = card.classList.contains("is-cycle-active");
        if (isSettled) {
          card.style.zIndex = String(26 + (Number.isFinite(dealIndex) ? dealIndex : i));
          card.style.setProperty("--w1", `${landW}px`);
          card.style.setProperty("--h1", `${landH}px`);
        } else if (isActive) {
          card.style.zIndex = "58";
        } else {
          card.style.zIndex = "2";
          card.style.setProperty("--x0", `${x0Base + fanX}px`);
          card.style.setProperty("--y0", `${y0Base + fanY}px`);
        }
      });
    };
    const resetExploreDealCycle = (dealRoot) => {
      if (!dealRoot) return;
      dealRoot.classList.remove("is-flying", "is-shuffling", "is-seating", "is-stacking");
      dealRoot.querySelectorAll(".setup-deal-card--explore").forEach((card) => {
        card.classList.remove(
          "is-dealt",
          "is-settled",
          "is-landing",
          "is-shuffling",
          "is-revealed",
          "is-seating",
          "is-slot-horizontal",
          "is-explore-entering",
          "is-explore-entered"
        );
        card.querySelectorAll(".setup-deal-events-layer").forEach((layer) => {
          layer.classList.remove("is-placed", "is-flying-layer");
        });
        card.querySelectorAll(".setup-deal-explore-stack-card").forEach((c) => {
          c.classList.remove("is-stack-hidden");
        });
        card.classList.remove("is-cycle-active");
      });
      layoutExploreGroup(dealRoot);
    };
    const runExploreShufflePass = (dealRoot, card) => new Promise((resolve) => {
      dealRoot.classList.remove("is-shuffling");
      card?.classList.remove("is-shuffling");
      void dealRoot.offsetWidth;
      dealRoot.classList.add("is-shuffling");
      card?.classList.add("is-shuffling");
      coachLater(() => {
        dealRoot.classList.remove("is-shuffling");
        card?.classList.remove("is-shuffling");
        resolve();
      }, 860);
    });
    const prepareExploreFromLeft = (dealRoot, card) => new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      card.classList.remove("is-dealt", "is-explore-entered", "is-slot-horizontal");
      card.classList.add("is-explore-entering", "is-cycle-active");
      layoutExploreGroup(dealRoot);
      void card.offsetWidth;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          card.classList.add("is-explore-entered");
          coachLater(() => {
            card.classList.remove("is-explore-entering", "is-explore-entered");
            resolve();
          }, 720);
        });
      });
    });
    const runExploreFlyToSlot = (dealRoot, card) => new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      dealRoot.classList.add("is-flying");
      card.classList.add("is-dealt", "is-landing");
      coachLater(() => {
        layoutExploreGroup(dealRoot);
        card.classList.remove("is-landing");
        dealRoot.classList.remove("is-flying");
        resolve();
      }, 780);
    });
    const runExploreSeatShell = (dealRoot, card) => new Promise((resolve) => {
      layoutExploreGroup(dealRoot);
      dealRoot.classList.add("is-seating");
      card.classList.add("is-seating", "is-slot-horizontal");
      coachLater(() => {
        dealRoot.classList.remove("is-seating");
        card.classList.remove("is-seating", "is-dealt");
        layoutExploreGroup(dealRoot);
        resolve();
      }, 760);
    });
    const runExploreSeatPortrait = (dealRoot, card) => new Promise((resolve) => {
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutExploreGroup(dealRoot);
      if (reduce) {
        card.classList.remove("is-dealt", "is-cycle-active");
        card.classList.add("is-revealed", "is-settled", "is-slot-horizontal");
        layoutExploreGroup(dealRoot);
        resolve();
        return;
      }
      dealRoot.classList.add("is-seating");
      void card.offsetWidth;
      requestAnimationFrame(() => {
        card.classList.add("is-seating");
      });
      coachLater(() => {
        card.classList.add("is-seat-swap");
        dealRoot.classList.remove("is-seating");
        card.classList.remove("is-seating", "is-dealt", "is-cycle-active");
        card.classList.add("is-revealed", "is-settled", "is-slot-horizontal");
        layoutExploreGroup(dealRoot);
        void card.offsetWidth;
        requestAnimationFrame(() => card.classList.remove("is-seat-swap"));
        resolve();
      }, 780);
    });
    const runExploreEventsStack = (dealRoot, card) => new Promise((resolve) => {
      const layers = [...card.querySelectorAll(".setup-deal-events-layer")];
      dealRoot.classList.add("is-stacking");
      layers.forEach((layer, i) => {
        coachLater(() => {
          layer.classList.add("is-flying-layer");
          coachLater(() => {
            layer.classList.add("is-placed");
            layer.classList.remove("is-flying-layer");
          }, 420);
        }, 120 + i * 240);
      });
      const endMs = 120 + layers.length * 240 + 520;
      coachLater(() => {
        dealRoot.classList.remove("is-stacking");
        card.classList.remove("is-cycle-active");
        card.classList.add("is-revealed", "is-settled");
        layoutExploreGroup(dealRoot);
        resolve();
      }, endMs);
    });
    let exploreDealLoopBusy = false;
    const runExploreDecksDeal = (rootSel = "#setup-deal-explore", phaseNum = 3) => {
      const dealRoot = appEl4.querySelector(rootSel);
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutExploreGroup(dealRoot);
      if (reduce) {
        dealRoot.querySelectorAll(".setup-deal-card--explore").forEach((c) => {
          c.classList.add("is-dealt", "is-revealed", "is-settled", "is-slot-horizontal");
          c.querySelectorAll(".setup-deal-events-layer").forEach((l) => l.classList.add("is-placed"));
        });
        dealRoot.classList.add("is-ready", "is-settled-layer", "is-positioned");
        return;
      }
      if (exploreDealLoopBusy) return;
      exploreDealLoopBusy = true;
      dealRoot.classList.add("is-ready");
      dealRoot.classList.remove("is-settled-layer", "is-flying", "is-shuffling", "is-stacking");
      const orderedCards = [...dealRoot.querySelectorAll(".setup-deal-card--explore")].sort(
        (a, b) => Number(a.dataset.deal) - Number(b.dataset.deal)
      );
      (async () => {
        try {
          const motionOk = !(typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
          const pauseBetweenDecks = motionOk ? 380 : 0;
          while (bindGen === _coachBindGen && _setupDeckCoachPhase === phaseNum) {
            const root2 = appEl4.querySelector(rootSel);
            if (!root2 || root2.classList.contains("is-settled-layer")) break;
            resetExploreDealCycle(root2);
            for (const card of orderedCards) {
              if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
              const isEvents = card.classList.contains("setup-deal-card--explore-events");
              await prepareExploreFromLeft(root2, card);
              for (let pass = 0; pass < 3; pass++) {
                if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
                await runExploreShufflePass(root2, card);
              }
              await runExploreFlyToSlot(root2, card);
              if (isEvents) {
                await runExploreSeatShell(root2, card);
                await runExploreEventsStack(root2, card);
              } else {
                await runExploreSeatPortrait(root2, card);
              }
              if (pauseBetweenDecks > 0) await sleep3(pauseBetweenDecks);
            }
            if (bindGen !== _coachBindGen || _setupDeckCoachPhase !== phaseNum) break;
            settleCoachDealRoot(appEl4.querySelector(rootSel));
            break;
          }
        } finally {
          exploreDealLoopBusy = false;
          if (_setupDeckCoachPhase > phaseNum) settleCoachDealRoot(appEl4.querySelector(rootSel));
        }
      })();
    };
    const layoutDealGroup = (dealRoot, targetSlots) => {
      if (!dealRoot || !deck || !targetSlots.length) return;
      if (dealRoot.id === "setup-deal-zero" || dealRoot.id === "setup-deal-rest") {
        layoutPoolGroup(dealRoot, targetSlots);
        return;
      }
      if (dealRoot.id === "setup-deal-explore" || dealRoot.id === "setup-deal-potions") {
        layoutExploreGroup(dealRoot);
        return;
      }
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      const isNotchDeal = dealRoot.id === "setup-deal-elixir" || dealRoot.id === "setup-deal-trophy";
      [...dealRoot.querySelectorAll(".setup-deal-card")].forEach((card, i) => {
        const slot = targetSlots[i];
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const w = isNotchDeal ? Math.max(24, sr.width) : Math.max(28, sr.width);
        const h = isNotchDeal ? Math.max(22, sr.height) : Math.max(40, sr.height);
        const x0 = dr.left - pr.left + (dr.width - w) / 2;
        const y0 = dr.top - pr.top + (dr.height - h) / 2;
        const x1 = sr.left - pr.left + (sr.width - w) / 2;
        const y1 = sr.top - pr.top + (sr.height - h) / 2;
        card.style.setProperty("--w", `${w}px`);
        card.style.setProperty("--h", `${h}px`);
        card.style.setProperty("--x0", `${x0}px`);
        card.style.setProperty("--y0", `${y0}px`);
        card.style.setProperty("--x1", `${x1}px`);
        card.style.setProperty("--y1", `${y1}px`);
        card.style.zIndex = String(20 - i);
      });
    };
    const runDealGroup = (dealRoot) => {
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card")].filter(
        (c) => !c.classList.contains("is-settled") && !c.classList.contains("is-dealt")
      );
      if (reduce) {
        cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
        dealRoot.classList.add("is-ready");
        return;
      }
      dealRoot.classList.add("is-ready");
      cards.forEach((card, i) => {
        coachLater(() => card.classList.add("is-dealt"), 80 + i * 160);
        coachLater(() => card.classList.add("is-flipped"), 420 + i * 220);
      });
    };
    const layoutMonsterStacks = () => {
      if (phase < 6 || !deck) return;
      const dealRoot = appEl4.querySelector("#setup-deal-monsters");
      if (!dealRoot) return;
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      dealRoot.querySelectorAll(".setup-deal-card--monster").forEach((card, i) => {
        const slot = monsterCardSlots[i];
        if (!slot) return;
        const sr = (slot.querySelector(".map-monster-card-well") || slot).getBoundingClientRect();
        const w = Math.max(22, sr.width);
        const h = Math.max(36, sr.height);
        card.style.setProperty("--w", `${w}px`);
        card.style.setProperty("--h", `${h}px`);
        card.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
        card.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
        card.style.setProperty("--x1", `${sr.left - pr.left}px`);
        card.style.setProperty("--y1", `${sr.top - pr.top - 4 * h * 0.06}px`);
        card.style.zIndex = String(24 - i);
      });
      dealRoot.querySelectorAll(".setup-monster-token-chip").forEach((chip2, i) => {
        const slot = monsterTokenSlots[i];
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const size = Math.max(22, Math.min(sr.width, sr.height) * 1.05);
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty(
          "--x0",
          `${dr.left - pr.left + (dr.width - size) / 2}px`
        );
        chip2.style.setProperty(
          "--y0",
          `${dr.top - pr.top + (dr.height - size) / 2}px`
        );
        chip2.style.setProperty(
          "--x1",
          `${sr.left - pr.left + (sr.width - size) / 2}px`
        );
        chip2.style.setProperty(
          "--y1",
          `${sr.top - pr.top + (sr.height - size) / 2}px`
        );
        chip2.style.zIndex = String(26 - i);
      });
    };
    const layoutLocFight = () => {
      if (phase < 7 || !deck) return;
      const dealRoot = appEl4.querySelector("#setup-deal-loc-fight");
      if (!dealRoot) return;
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      dealRoot.querySelectorAll(".setup-loc-token-chip").forEach((chip2, i) => {
        const slot = locTokenSlots[i];
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const size = Math.max(26, Math.min(sr.width, sr.height) * 1.05);
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
        chip2.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
        chip2.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
        chip2.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
        chip2.style.zIndex = String(28 - i);
      });
      const fightCard = dealRoot.querySelector(".setup-deal-card--fight");
      if (fightCard && fightSlot) {
        const sr = fightSlot.getBoundingClientRect();
        const w = Math.max(10, sr.width);
        const h = Math.max(14, sr.height);
        fightCard.style.setProperty("--w", `${w}px`);
        fightCard.style.setProperty("--h", `${h}px`);
        fightCard.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
        fightCard.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
        fightCard.style.setProperty("--x1", `${sr.left - pr.left}px`);
        fightCard.style.setProperty("--y1", `${sr.top - pr.top}px`);
        fightCard.style.zIndex = "30";
      }
    };
    const layoutGoldDice = () => {
      if (phase < 8 || !deck) return;
      const dealRoot = appEl4.querySelector("#setup-deal-gold-dice");
      if (!dealRoot) return;
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      const goldEls = [...preview.querySelectorAll(".map-gold-coin")];
      dealRoot.querySelectorAll(".setup-gold-chip").forEach((chip2, i) => {
        const slot = goldEls[i] || goldBank;
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const size = Math.max(18, Math.min(sr.width, sr.height) * 1.1);
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
        chip2.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
        chip2.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
        chip2.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
        chip2.style.zIndex = String(32 - i);
      });
      dealRoot.querySelectorAll(".setup-die-chip").forEach((chip2, i) => {
        const slot = dieSlots[i];
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const size = Math.max(18, Math.min(sr.width, sr.height) * 0.8);
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
        chip2.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
        chip2.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
        chip2.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
        chip2.style.zIndex = String(36 - i);
      });
    };
    const layoutAreaCards = () => {
      if (phase < 9 || !deck) return;
      const dealRoot = appEl4.querySelector("#setup-deal-area-cards");
      if (!dealRoot) return;
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      dealRoot.querySelectorAll(".setup-area-card-chip").forEach((chip2, n) => {
        const i = Number(chip2.dataset.dealArea ?? n);
        const slot = cardTokenSlots[i];
        if (!slot) return;
        const sr = slot.getBoundingClientRect();
        const size = Math.max(24, Math.min(sr.width, sr.height));
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - size) / 2}px`);
        chip2.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - size) / 2}px`);
        chip2.style.setProperty("--x1", `${sr.left - pr.left + (sr.width - size) / 2}px`);
        chip2.style.setProperty("--y1", `${sr.top - pr.top + (sr.height - size) / 2}px`);
        chip2.style.zIndex = String(45 - i);
      });
    };
    const layoutMonsterSpawn = () => {
      if (phase < 9 || !deck) return;
      const dealRoot = appEl4.querySelector("#setup-deal-monster-spawn");
      if (!dealRoot) return;
      const pr = previewOrigin();
      const dr = deck.getBoundingClientRect();
      if (pr.width < 8 || dr.width < 2) return;
      dealRoot.querySelectorAll(".setup-deal-card--spawn").forEach((card, n) => {
        const i = Number(card.dataset.deal ?? n);
        const slot = spawnCardSlots[i];
        if (!slot) return;
        const sr = (slot.querySelector(".map-card-slot-well") || slot).getBoundingClientRect();
        const w = sr.width;
        const h = sr.height;
        card.style.setProperty("--w", `${w}px`);
        card.style.setProperty("--h", `${h}px`);
        card.style.setProperty("--x0", `${dr.left - pr.left + (dr.width - w) / 2}px`);
        card.style.setProperty("--y0", `${dr.top - pr.top + (dr.height - h) / 2}px`);
        card.style.setProperty("--x1", `${sr.left - pr.left}px`);
        card.style.setProperty("--y1", `${sr.top - pr.top}px`);
        card.style.zIndex = String(34 - i);
      });
      dealRoot.querySelectorAll(".setup-spawn-token-chip").forEach((chip2, i) => {
        const node = spawnLocNodes[i];
        const fromTok = monsterTokenSlots[i] || deck;
        if (!node || !fromTok) return;
        const disc = node.querySelector(".map-node-disc");
        const nr = (disc || node).getBoundingClientRect();
        const fr = fromTok.getBoundingClientRect();
        const size = Math.max(11, Math.min(nr.width, nr.height) * 0.72);
        chip2.style.setProperty("--s", `${size}px`);
        chip2.style.setProperty("--x0", `${fr.left - pr.left + (fr.width - size) / 2}px`);
        chip2.style.setProperty("--y0", `${fr.top - pr.top + (fr.height - size) / 2}px`);
        chip2.style.setProperty("--x1", `${nr.left - pr.left + (nr.width - size) / 2}px`);
        chip2.style.setProperty("--y1", `${nr.top - pr.top + (nr.height - size) / 2}px`);
        chip2.style.zIndex = String(42 - i);
      });
    };
    const layoutAll = () => {
      layoutMainDeck();
      if (phase === 0) layoutCoachSideTile();
      layoutDealGroup(appEl4.querySelector("#setup-deal-zero"), zeroSlots);
      layoutDealGroup(appEl4.querySelector("#setup-deal-rest"), restSlots);
      layoutDealGroup(appEl4.querySelector("#setup-deal-explore"), exploreSlots);
      if (elixirSlot && trophySlot) {
        layoutDealGroup(appEl4.querySelector("#setup-deal-potions"), [elixirSlot, trophySlot]);
      }
      layoutMonsterStacks();
      layoutLocFight();
      layoutGoldDice();
      layoutAreaCards();
      layoutMonsterSpawn();
      preview.querySelectorAll(".setup-deal.is-settled-layer").forEach((el) => {
        el.classList.add("is-positioned");
      });
    };
    const runLocFight = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-loc-fight");
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutLocFight();
      const chips = [...dealRoot.querySelectorAll(".setup-loc-token-chip")];
      const fightCard = dealRoot.querySelector(".setup-deal-card--fight");
      if (reduce) {
        chips.forEach((c) => c.classList.add("is-dealt"));
        fightCard?.classList.add("is-dealt");
        dealRoot.classList.add("is-ready");
        return;
      }
      dealRoot.classList.add("is-ready");
      const shuffleMs = 3 * 860;
      if (fightCard) {
        fightCard.classList.add("is-shuffling");
        coachLater(() => fightCard.classList.remove("is-shuffling"), shuffleMs);
        coachLater(() => fightCard.classList.add("is-dealt"), shuffleMs + 120);
      }
      chips.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), shuffleMs + 700 + i * 220);
      });
    };
    const runGoldDice = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-gold-dice");
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutGoldDice();
      const golds = [...dealRoot.querySelectorAll(".setup-gold-chip")];
      const dice = [...dealRoot.querySelectorAll(".setup-die-chip")];
      const revealSvg = () => {
        dealRoot.classList.add("is-revealed-svg");
      };
      if (reduce) {
        golds.forEach((c) => c.classList.add("is-dealt"));
        dice.forEach((c) => c.classList.add("is-dealt"));
        dealRoot.classList.add("is-ready");
        revealSvg();
        return;
      }
      dealRoot.classList.add("is-ready");
      dice.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), 40 + i * 80);
      });
      golds.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), 320 + i * 70);
      });
      coachLater(revealSvg, 920);
    };
    const runMonsterStacks = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-monsters");
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutMonsterStacks();
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card--monster")];
      const chips = [...dealRoot.querySelectorAll(".setup-monster-token-chip")];
      if (reduce) {
        cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
        chips.forEach((c) => c.classList.add("is-dealt"));
        dealRoot.classList.add("is-ready");
        return;
      }
      dealRoot.classList.add("is-ready");
      const stepMs = 1e3;
      cards.forEach((card, i) => {
        coachLater(() => card.classList.add("is-dealt"), 150 + i * stepMs);
        coachLater(() => card.classList.add("is-flipped"), 150 + i * stepMs + 520);
      });
      chips.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), 150 + i * stepMs + 700);
      });
    };
    const runAreaCards = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-area-cards");
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutAreaCards();
      const chips = [...dealRoot.querySelectorAll(".setup-area-card-chip")];
      if (reduce) {
        chips.forEach((c) => c.classList.add("is-dealt"));
        dealRoot.classList.add("is-ready");
        return;
      }
      dealRoot.classList.add("is-ready");
      chips.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), 70 + i * 140);
      });
    };
    const applyDemoMonstersToBoard = () => {
      if (!state4.board) state4.board = defaultBoard();
      demoMonsterSetupRows().forEach((r) => {
        setMonsterForTerrain(state4.board, r.terrain, r.loc.id, { level: r.level });
      });
      saveState4();
    };
    const runMonsterSpawn = () => {
      const dealRoot = appEl4.querySelector("#setup-deal-monster-spawn");
      if (!dealRoot || dealRoot.classList.contains("is-settled-layer")) return;
      const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      layoutMonsterSpawn();
      const cards = [...dealRoot.querySelectorAll(".setup-deal-card--spawn")];
      const chips = [...dealRoot.querySelectorAll(".setup-spawn-token-chip")];
      if (reduce) {
        cards.forEach((c) => c.classList.add("is-dealt", "is-flipped"));
        chips.forEach((c) => c.classList.add("is-dealt"));
        dealRoot.classList.add("is-ready");
        applyDemoMonstersToBoard();
        return;
      }
      dealRoot.classList.add("is-ready");
      cards.forEach((card, i) => {
        coachLater(() => card.classList.add("is-dealt"), 80 + i * 160);
        coachLater(() => card.classList.add("is-flipped"), 340 + i * 180);
      });
      chips.forEach((chip2, i) => {
        coachLater(() => chip2.classList.add("is-dealt"), 420 + i * 200);
      });
      coachLater(() => applyDemoMonstersToBoard(), 420 + chips.length * 200 + 200);
    };
    const anchor = hl === 10 ? spawnCardSlots[1] || spawnLocNodes[0] || highlight[0] : hl === 9 ? cardTokenSlots[1] || cardTokenSlots[0] || highlight[0] : hl === 8 ? diceTray || goldBank || highlight[0] : hl === 7 ? locTokenSlots[1] || fightSlot || highlight[0] : hl === 6 ? monsterCardSlots[1] || monsterCardSlots[0] || highlight[0] : hl === 4 ? elixirSlot || highlight[0] : hl === 3 ? exploreSlots[1] || exploreSlots[0] : phase >= 1 ? highlight[1] || highlight[0] : highlight[0];
    const syncCoachLayout = (run) => {
      if (bindGen !== _coachBindGen) return;
      layoutAll();
      placeBubble(anchor);
      run?.();
    };
    const afterLayout = (run) => {
      requestAnimationFrame(() => syncCoachLayout(run));
      window.setTimeout(() => syncCoachLayout(), 440);
      window.setTimeout(() => syncCoachLayout(), 1300);
    };
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => {
        if (bindGen !== _coachBindGen) return ro.disconnect();
        layoutAll();
      });
      ro.observe(preview);
      _coachResizeAbort.signal.addEventListener("abort", () => ro.disconnect());
    }
    if (hl === 1) {
      bindZeroPoolSlotPreviews(preview, zeroSlots, _coachResizeAbort.signal);
      afterLayout(() => runZeroPoolDeal());
    } else if (hl === 2) {
      bindRestPoolSlotPreviews(preview, restSlots, _coachResizeAbort.signal, zeroSlots);
      afterLayout(() => runRestPoolDeal());
    } else if (hl === 3) {
      afterLayout(() => runExploreDecksDeal());
    } else if (hl === 4) {
      afterLayout(() => runExploreDecksDeal("#setup-deal-potions", 4));
    } else if (hl === 6) {
      afterLayout(() => {
        runAreaCards();
        coachLater(() => {
          if (bindGen === _coachBindGen) runMonsterStacks();
        }, 1e3);
      });
    } else if (hl === 7) {
      afterLayout(() => runLocFight());
    } else if (hl === 8) {
      afterLayout(() => runGoldDice());
    } else if (hl === 9) {
      afterLayout(() => runAreaCards());
    } else if (hl === 10) {
      afterLayout(() => runMonsterSpawn());
    } else if (hl > 1) {
      afterLayout();
    } else if (hl === 0) {
      afterLayout(() => runMainDeckEnter());
    } else {
      requestAnimationFrame(() => syncCoachLayout());
    }
    let resizeRaf = 0;
    window.addEventListener(
      "resize",
      () => {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = 0;
          if (bindGen !== _coachBindGen) return;
          placeBubble(anchor);
          layoutAll();
        });
      },
      { passive: true, signal: _coachResizeAbort.signal }
    );
  }
  function escapeHtml6(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function turnShell2(title, body) {
    const tabs = [
      ["hub", `${ICO.trophy()}<span>Start</span>`],
      ["I", `<b>I</b><span>Ruch</span>`],
      ["II", `<b>II</b><span>Akcja</span>`],
      ["III", `<b>III</b><span>Karty</span>`]
    ];
    const active = state4.turn.phase;
    const p = activePlayer3();
    const school = schoolById4(p.schoolId);
    shell3(`
    <section class="panel turn-hud">
      <header class="th-bar">
        <span class="th-who">${schoolIcon(p.schoolId)}<strong>${escapeHtml6(p.name)}</strong><small>${school.name}</small></span>
        <nav class="th-phases" aria-label="Fazy tury">
          ${tabs.map(
      ([id, label]) => `<button class="th-phase ${active === id ? "active" : ""}" data-phase="${id}">${label}</button>`
    ).join("")}
        </nav>
        <span class="th-res" aria-label="Zasoby">
          <span class="th-res__i"><img src="./img/cards/action/common-back.png" alt="" /><b>${p.cards ?? 0}</b></span>
          <span class="th-res__i"><img src="./img/gold/coin-gold.png" alt="" /><b>${p.gold ?? 0}</b></span>
          ${isSolo4() ? `<span class="th-res__i th-res__turn" title="Numer tury">T<b>${state4.turnNumber || 1}</b></span>` : ""}
        </span>
      </header>
      ${soloTurnBadgeHtml()}
      <h1 class="th-title">${title}</h1>
      <div class="step-body th-body">${body}</div>
      <div class="actions th-actions" id="turn-actions"></div>
    </section>
  `);
    bindSoloTurnCounter();
    appEl4.querySelectorAll("[data-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-phase");
        if (id === "hub") setTurn2("hub", "hub");
        else if (id === "I") setTurn2("I", "phase1-start");
        else if (id === "II") setTurn2("II", "phase2");
        else if (id === "III") {
          const cur = state4.turn?.phase;
          if (cur === "III") return;
          setTurn2(cur === "I" || cur === "II" ? cur : "II", "skip-confirm", { skipFrom: cur });
        }
      });
    });
  }
  function setTurn2(phase, screen, extra = {}) {
    let moveTo = extra.moveTo !== void 0 ? extra.moveTo : state4.turn?.moveTo || null;
    let moveCost = extra.moveCost !== void 0 ? extra.moveCost : state4.turn?.moveCost || null;
    let exploreDeck = extra.exploreDeck !== void 0 ? extra.exploreDeck : state4.turn?.exploreDeck || null;
    let fightResult = extra.fightResult !== void 0 ? extra.fightResult : state4.turn?.fightResult || null;
    if (extra.clearMove) {
      moveTo = null;
      moveCost = null;
    }
    if (extra.clearExplore) exploreDeck = null;
    const exploreQuest = extra.clearExplore ? null : extra.exploreQuest !== void 0 ? extra.exploreQuest : state4.turn?.exploreQuest || null;
    const questTerrain = extra.clearExplore ? null : extra.questTerrain !== void 0 ? extra.questTerrain : state4.turn?.questTerrain || null;
    if (extra.clearFightResult) fightResult = null;
    const witcherResult = extra.witcherResult !== void 0 ? extra.witcherResult : state4.turn?.witcherResult || null;
    state4.turn = { phase, screen, moveTo, moveCost, exploreDeck, fightResult, witcherResult, exploreQuest, questTerrain };
    if (extra.skipFrom) state4.turn.skipFrom = extra.skipFrom;
    if (extra.attrs) state4.turn.attrs = extra.attrs;
    if (extra.tracking) state4.turn.tracking = extra.tracking;
    const p = activePlayer3();
    if (p && phase !== "hub" && !p.turnStart) p.turnStart = snapshotPlayer(p);
    if (p) {
      if (phase === "I") p.nowDoing = "faza1";
      else if (screen === "fight" || screen === "fight-monster" || screen === "fight-monster-result" || screen === "fight-witcher" || screen === "fight-witcher-result")
        p.nowDoing = "walka";
      else if (screen === "meditate") p.nowDoing = "medytacja";
      else if (screen === "explore") p.nowDoing = "eksploracja";
      else if (phase === "III") p.nowDoing = "faza3";
      else if (phase === "hub") p.nowDoing = "czekam";
    }
    saveState4();
    render4();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function nextPlayer2() {
    const finished = activePlayer3();
    if (finished) {
      delete finished.turnStart;
      delete finished.phase3Target;
      delete finished.pokerWithTurn;
      delete finished.done;
    }
    state4.pokerLog = [];
    if (isSolo4()) {
      state4.activeIndex = 0;
      state4.turnNumber = Math.min(999, (state4.turnNumber || 1) + 1);
    } else {
      const next2 = (state4.activeIndex + 1) % state4.players;
      if (next2 === 0) state4.turnNumber = Math.min(999, (state4.turnNumber || 1) + 1);
      state4.activeIndex = next2;
    }
    setTurn2("hub", "hub");
  }
  function soloTurnBadgeHtml() {
    if (!isSolo4()) return "";
    const n = state4.turnNumber || 1;
    return `
    <div class="solo-turn-counter" role="status" aria-live="polite">
      <span class="solo-turn-label">Tura</span>
      <strong class="solo-turn-num">${n}</strong>
      <span class="solo-turn-actions">
        <button type="button" class="btn btn-secondary" data-turn-delta="-1" title="Cofnij tur\u0119" ${n <= 1 ? "disabled" : ""}>\u2212</button>
        <button type="button" class="btn btn-secondary" data-turn-delta="1" title="Dodaj tur\u0119">+</button>
      </span>
    </div>`;
  }
  function bindSoloTurnCounter() {
    appEl4.querySelectorAll("[data-turn-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.getAttribute("data-turn-delta"));
        state4.turnNumber = Math.max(1, Math.min(999, (state4.turnNumber || 1) + delta));
        saveState4();
        render4();
      });
    });
  }
  function setupMonstersStepActive() {
    if (state4.view !== "setup") return false;
    const steps = buildSetupSteps(state4.players, state4.roster);
    const index = Math.min(state4.setupIndex, steps.length - 1);
    return steps[index]?.id === "monsters";
  }
  function refreshSetupMonstersDom() {
    if (!setupMonstersStepActive()) {
      render4();
      return;
    }
    const embed = appEl4.querySelector(".setup-map-embed");
    const panelWrap = appEl4.querySelector(".setup-monsters-panel-wrap");
    if (!embed || !panelWrap) {
      render4();
      return;
    }
    const stage = embed.querySelector(".map-stage");
    if (stage) {
      const doc = new DOMParser().parseFromString(
        mapSvgHtml(state4.board, state4.roster, { schoolById: schoolById4, setupPreview: true, setupCoachPhase: 9 }),
        "text/html"
      );
      [".map-nodes", ".map-num-badges"].forEach((sel) => {
        const fresh = doc.querySelector(sel);
        const old = stage.querySelector(sel);
        if (fresh && old) old.replaceWith(fresh);
      });
    } else {
      render4();
      return;
    }
    panelWrap.innerHTML = monstersPanelHtml(state4.board, state4.players || 1, state4.roster?.[0]?.name || "");
    const areaRoot = appEl4.querySelector("#setup-deal-area-cards");
    const spawnRoot = appEl4.querySelector("#setup-deal-monster-spawn");
    if (areaRoot) areaRoot.outerHTML = setupAreaTokensOnCardsHtml({ settled: true });
    if (spawnRoot) spawnRoot.outerHTML = setupMonsterSpawnHtml({ settled: true });
    requestAnimationFrame(() => {
      bindSetupDeckCoach(9, { runPhase: 99 });
      window.setTimeout(() => appEl4.querySelectorAll(".is-coach-target").forEach((e) => e.classList.remove("is-coach-target")), 400);
    });
    bindSetupMonsterMapClicks();
    bindMonsterPanelControls2();
  }
  function afterMonsterBoardChange() {
    if (state4.view !== "board") normalizeMonsterLevels(state4.board, state4.players || 1);
    saveState4();
    if (setupMonstersStepActive()) refreshSetupMonstersDom();
    else render4();
  }
  function bindSetupMonsterMapClicks() {
    const root2 = appEl4.querySelector(".setup-monsters-grid");
    if (!root2) return;
    root2.querySelectorAll(".map-node").forEach((g) => {
      g.addEventListener("click", () => {
        state4.board.selectedLoc = g.getAttribute("data-loc");
        state4.board.placeError = null;
        afterMonsterBoardChange();
      });
    });
  }
  function bindMonsterPanelControls2() {
    appEl4.querySelectorAll("[data-monster-cycle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const terrain = btn.getAttribute("data-monster-cycle");
        const delta = Number(btn.getAttribute("data-delta") || 1);
        const result = cycleMonsterTerrain(state4.board, terrain, delta);
        if (!result.ok) state4.board.placeError = result.reason;
        else state4.board.placeError = null;
        afterMonsterBoardChange();
      });
    });
    appEl4.querySelectorAll("[data-monster-num]").forEach((input) => {
      const apply = () => {
        const terrain = input.getAttribute("data-monster-num");
        const raw = String(input.value || "").trim();
        if (raw === "") {
          const result2 = setMonsterForTerrain(state4.board, terrain, null);
          if (!result2.ok) state4.board.placeError = result2.reason;
          else state4.board.placeError = null;
          afterMonsterBoardChange();
          return;
        }
        const result = setMonsterTerrainByNumber(state4.board, terrain, raw);
        if (!result.ok) state4.board.placeError = result.reason;
        else state4.board.placeError = null;
        afterMonsterBoardChange();
      };
      input.addEventListener("change", apply);
      input.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          apply();
        }
      });
    });
    appEl4.querySelectorAll("[data-monster-terrain-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const terrain = btn.getAttribute("data-monster-terrain-level");
        const level = btn.getAttribute("data-level") || "I";
        const result = state4.view === "board" ? setMonsterTerrainLevel(state4.board, terrain, level) : chooseMonsterLevel(state4.board, terrain, level, state4.players || 1);
        if (!result.ok) state4.board.placeError = result.reason;
        else state4.board.placeError = null;
        afterMonsterBoardChange();
      });
    });
    appEl4.querySelectorAll("[data-monster-terrain-clear]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const terrain = btn.getAttribute("data-monster-terrain-clear");
        setMonsterForTerrain(state4.board, terrain, null);
        state4.board.placeError = null;
        afterMonsterBoardChange();
      });
    });
  }
  function bindChoices2() {
    appEl4.querySelectorAll(".choice[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.disabled || btn.classList.contains("choice-disabled")) return;
        const goto = btn.getAttribute("data-goto");
        if (goto === "phase2") {
          state4.board.highlightFrom = null;
          setTurn2("II", "phase2", { clearMove: true });
        } else if (goto === "move") {
          const ap = activePlayer3();
          if (ap && !ap.locationId) placeAtSchool(ap, { force: true });
          state4.board.highlightFrom = ap?.locationId || null;
          setTurn2("I", "move-pick", { clearMove: true });
        } else if (goto === "poker") setTurn2("I", "poker");
        else if (goto === "area-action") setTurn2("I", "area-action");
        else if (goto === "tracking") setTurn2("I", "tracking", { tracking: { step: 1 } });
        else if (goto === "attrs-school") setTurn2("I", "attrs", { attrs: { mode: "school", back: { phase: "I", screen: "after-move" } } });
        else if (goto === "attrs-free") setTurn2("I", "attrs", { attrs: { mode: "free", back: { phase: "I", screen: "after-move" } } });
        else if (goto === "fight") setTurn2("II", "fight");
        else if (goto === "meditate") setTurn2("II", "meditate");
        else if (goto === "explore") setTurn2("II", "explore");
        else if (goto === "fight-monster") setTurn2("II", "fight-monster");
        else if (goto === "fight-witcher") setTurn2("II", "fight-witcher");
        else if (goto === "phase3") setTurn2("III", "phase3");
      });
    });
  }
  function fightOptionsFor2(player) {
    return phase2FightOptions(player, {
      board: state4.board,
      roster: state4.roster,
      isSolo: isSolo4()
    });
  }
  function bindMoveCostTurn2() {
    appEl4.querySelectorAll("[data-move-cost]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const costId = btn.getAttribute("data-move-cost");
        const p = activePlayer3();
        const toId = state4.turn.moveTo;
        if (!p || !toId) return;
        const result = applyMoveCost(p, costId);
        if (!result.ok) {
          window.alert(result.reason);
          return;
        }
        p.locationId = toId;
        state4.board.selectedLoc = toId;
        state4.board.movePrompt = null;
        state4.board.highlightFrom = null;
        finishMoveTo2(p, toId, costId);
      });
    });
  }
  function finishMoveTo2(p, toId, costId) {
    p.nowDoing = "faza1";
    setTurn2("I", "field-confirm", { moveTo: toId, moveCost: costId });
  }
  function proceedAfterFieldConfirm(p) {
    p.nowDoing = "faza1";
    setTurn2("I", "after-move", { moveTo: p.locationId, moveCost: state4.turn?.moveCost || null });
  }
  function bindResourceAdjust2(player) {
    appEl4.querySelectorAll("[data-adj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const field = btn.getAttribute("data-adj");
        const delta = Number(btn.getAttribute("data-delta"));
        if (!player || !field) return;
        if (field === "cards") player.cards = Math.max(0, Math.min(20, (player.cards || 0) + delta));
        if (field === "gold") player.gold = Math.max(0, Math.min(99, (player.gold || 0) + delta));
        if (field === "elixirs") player.elixirs = Math.max(0, Math.min(4, (player.elixirs || 0) + delta));
        saveState4();
        render4();
      });
    });
  }
  function bindAttrAdjust2(player) {
    ensureCombatTrack(player);
    appEl4.querySelectorAll("[data-attr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-attr");
        const delta = Number(btn.getAttribute("data-delta"));
        if (!key || !player.attrs) return;
        player.attrs[key] = Math.max(1, Math.min(5, (player.attrs[key] || 1) + delta));
        if (key === "defense" && (player.shield || 0) > player.attrs.defense) {
          player.shield = player.attrs.defense;
        }
        saveState4();
        render4();
      });
    });
    appEl4.querySelectorAll("[data-shield-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delta = Number(btn.getAttribute("data-shield-delta"));
        const max = player.attrs?.defense || 1;
        player.shield = Math.max(0, Math.min(max, (player.shield || 0) + delta));
        saveState4();
        render4();
      });
    });
  }
  function bindTrailForms2(player) {
    ensureCombatTrack(player);
    appEl4.querySelectorAll("[data-trail-monster]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const terrain = btn.getAttribute("data-trail-monster");
        const locId = btn.getAttribute("data-loc");
        const kind = btn.getAttribute("data-kind") || "trail";
        if (!terrain) return;
        if (kind === "clear") {
          player.trails[terrain] = null;
          saveState4();
          render4();
          return;
        }
        if (!locId || !locById(locId)) return;
        player.trails[terrain] = { kind: "trail", locId, goldOnToken: 0 };
        saveState4();
        render4();
      });
    });
  }
  function bindFieldChangeModal2(player) {
    const btn = appEl4.querySelector("#field-modal-confirm");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const checks = [...appEl4.querySelectorAll("[data-field-action]:checked")];
      const ordered = checks.map((el) => el.getAttribute("data-field-action")).filter(Boolean).sort((a, b) => (a === "level:up") - (b === "level:up"));
      if (ordered.filter((id) => id.startsWith("attr:") || id.startsWith("school:")).length > 1) {
        window.alert("Akcja obszaru pozwala podnie\u015B\u0107 tylko 1 atrybut (instrukcja s. 35\u201336). Zaznacz jeden.");
        return;
      }
      for (const id of ordered) {
        if (id === "level:up" && !levelUpStatus(player).can) continue;
        const res = applyFieldChange(player, id);
        if (!res.ok) {
          window.alert(res.reason || "Nie uda\u0142o si\u0119 zastosowa\u0107 zmiany.");
          return;
        }
        if (id.startsWith("attr:") || id.startsWith("school:")) markTrain(player);
      }
      saveState4();
      proceedAfterFieldConfirm(player);
    });
  }
  function bindQuestForms2(player) {
    appEl4.querySelectorAll("[data-xq]").forEach((b) => b.addEventListener("click", () => {
      const v = b.getAttribute("data-xq");
      setTurn2("II", "explore-resolve", { exploreQuest: v === "cancel" ? null : v, questTerrain: null });
    }));
    appEl4.querySelectorAll("[data-xq-terrain]").forEach((b) => b.addEventListener("click", () => {
      setTurn2("II", "explore-resolve", { exploreQuest: "quest", questTerrain: b.getAttribute("data-xq-terrain") });
    }));
    appEl4.querySelectorAll("[data-xq-area]").forEach((b) => b.addEventListener("click", () => {
      const locationId = b.getAttribute("data-xq-area");
      if (!locById(locationId)) return;
      ensureQuests(player).push({ id: newQuestId(), title: "Zadanie", locationId, eventCard: "", note: "" });
      saveState4();
      setTurn2("II", "explore-resolve", { exploreQuest: "now", questTerrain: null });
    }));
    appEl4.querySelectorAll("[data-open-attrs]").forEach((b) => b.addEventListener("click", () => {
      const back2 = { phase: state4.turn.phase, screen: state4.turn.screen };
      setTurn2(state4.turn.phase, "attrs", { attrs: { mode: "manual", back: back2 } });
    }));
    const addBtn = appEl4.querySelector("#quest-add-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        ensureQuests(player);
        const title = (appEl4.querySelector("#quest-title")?.value || "").trim() || "Zadanie";
        const locationId = appEl4.querySelector("#quest-loc")?.value;
        const eventCard = (appEl4.querySelector("#quest-event")?.value || "").trim();
        const note = (appEl4.querySelector("#quest-note")?.value || "").trim();
        if (!locationId || !locById(locationId)) {
          window.alert("Wybierz lokacj\u0119 zadania.");
          return;
        }
        player.quests.push({
          id: newQuestId(),
          title: title.replace(/[<>]/g, ""),
          locationId,
          eventCard: eventCard.replace(/[<>]/g, ""),
          note: note.replace(/[<>]/g, "")
        });
        saveState4();
        render4();
      });
    }
    appEl4.querySelectorAll("[data-track-claim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-track-claim");
        ensureQuests(player);
        const q = player.quests.find((x) => x.id === id);
        if (q) {
          ensureCombatTrack(player);
          player.gold = (player.gold || 0) + 1;
          player.trails[q.trackTerrain] = { kind: "trail", locId: q.monsterLocId, goldOnToken: 0 };
          player.quests = player.quests.filter((x) => x.id !== id);
        }
        saveState4();
        render4();
      });
    });
    appEl4.querySelectorAll("[data-quest-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-quest-done");
        ensureQuests(player);
        player.quests = player.quests.filter((q) => q.id !== id);
        saveState4();
        render4();
      });
    });
  }
  function addTurnButtons2(buttons) {
    const wrap = appEl4.querySelector("#turn-actions");
    if (!wrap) return;
    wrap.innerHTML = buttons.map(
      (b) => `<button class="btn ${b.primary ? "btn-primary" : "btn-secondary"}" data-act="${b.id}"${b.disabled ? " disabled" : ""}>${b.label}</button>`
    ).join("");
    wrap.querySelectorAll("[data-act]").forEach((btn) => {
      const conf = buttons.find((b) => b.id === btn.getAttribute("data-act"));
      if (conf) btn.addEventListener("click", conf.onClick);
    });
  }
  function resourcesTable2(n) {
    const rows = START_RESOURCES[n].map((r, i) => {
      const who = state4.roster[i] ? `${escapeHtml6(state4.roster[i].name)} (${schoolById4(state4.roster[i].schoolId).short})` : n === 1 ? "Ty (solo)" : PLAYER_LABELS[i];
      return `<tr><th>${who}</th><td>${r.cards} kart(y)</td><td>${r.gold} z\u0142ota</td></tr>`;
    }).join("");
    return `<table class="table"><thead><tr><th>Gracz</th><th>Karty</th><th>Z\u0142oto</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  function tableOverlayHtml2() {
    return `
    <div class="setup-coach" id="setup-coach" hidden>
      <div class="setup-coach-bubble" id="setup-coach-bubble"></div>
      <svg class="setup-coach-arrow" id="setup-coach-arrow" aria-hidden="true"></svg>
    </div>
    ${setupMainDeckStackHtml({ settled: true })}
    <div class="setup-deal setup-deal--zero${dealRootClass(true)}" id="setup-deal-zero" data-slots="zero" aria-hidden="true">${setupDealCardsHtml({ costs: SETUP_POOL_ZERO_FINAL_COSTS, settled: true, useCommonBack: true })}</div>
    <div class="setup-deal setup-deal--rest${dealRootClass(true)}" id="setup-deal-rest" data-slots="rest" aria-hidden="true">${setupDealCardsHtml({ costs: SETUP_POOL_REST_DEAL_COSTS, settled: true, useCommonBack: true })}</div>
    ${setupExploreDecksHtml({ settled: true })}
    ${setupPotionTrophyDecksHtml({ settled: true, elixirArt: ELIXIR_BACK_ART.src, trophyArt: TROPHY_BACK_ART.src, elixirHint: ELIXIR_HINT, trophyHint: TROPHY_DECK_HINT })}
    ${setupMonsterStacksHtml({ settled: true })}
    ${setupLocFightHtml({ settled: true })}
    ${setupGoldDiceHtml({ settled: true })}`;
  }
  function bindTableOverlay2() {
    requestAnimationFrame(() => {
      bindSetupDeckCoach(9, { runPhase: 99 });
      window.setTimeout(() => appEl4.querySelectorAll(".is-coach-target").forEach((e) => e.classList.remove("is-coach-target")), 600);
    });
  }
  registerViewContext2({ tableOverlayHtml: tableOverlayHtml2, bindTableOverlay: bindTableOverlay2, activePlayer: activePlayer3, appEl: appEl4, bindMonsterPanelControls: bindMonsterPanelControls2, finishMoveTo: finishMoveTo2, go: go4, isSolo: isSolo4, render: render4, saveState: saveState4, schoolById: schoolById4, shell: shell3, state: state4 });
  registerViewContext3({ activePlayer: activePlayer3, addTurnButtons: addTurnButtons2, appEl: appEl4, bindAttrAdjust: bindAttrAdjust2, bindChoices: bindChoices2, bindFieldChangeModal: bindFieldChangeModal2, bindMoveCostTurn: bindMoveCostTurn2, bindQuestForms: bindQuestForms2, bindResourceAdjust: bindResourceAdjust2, bindTrailForms: bindTrailForms2, escapeHtml: escapeHtml6, fightOptionsFor: fightOptionsFor2, go: go4, isSolo: isSolo4, nextPlayer: nextPlayer2, render: render4, resourcesTable: resourcesTable2, saveState: saveState4, schoolById: schoolById4, setTurn: setTurn2, state: state4, turnShell: turnShell2 });
  registerViewContext({ appEl: appEl4, applySchoolStarts: applySchoolStarts2, applyUiScale: applyUiScale2, continueAdventure: continueAdventure2, continueSummaryParts: continueSummaryParts2, ensureRoster: ensureRoster2, escapeAttr: escapeAttr2, escapeHtml: escapeHtml6, go: go4, goBack: goBack2, hasContinueSave: hasContinueSave2, isSolo: isSolo4, loadUiScale: loadUiScale2, render: render4, saveState: saveState4, schoolArtSrc: schoolArtSrc2, setPlayers: setPlayers2, shell: shell3, splashSchoolMedallionsHtml: splashSchoolMedallionsHtml2, startNewAdventure: startNewAdventure2, state: state4 });
  initScanZoom();
  initCardArtFallback();
  initCardHints();
  render4();
})();
