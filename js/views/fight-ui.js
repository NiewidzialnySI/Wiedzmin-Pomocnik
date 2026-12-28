/** Walka z potworem i wyniki walk — obrazki + krótkie podpisy (ciemna ramka, css/turn-hud.css, klasy fx-*). */
import { ICO, SCHOOL_ICON } from "../icons.js";
import { SCHOOL_SPECIALTIES, SCHOOL_TROPHIES, ATTRIBUTE_TROPHIES } from "../lexicon.js";
import { fatigueForReputation } from "../map-data.js";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Polska odmiana: pl(2, "karta", "karty", "kart") → "2 karty". */
export function pl(n, one, few, many) {
  const m10 = n % 10;
  const m100 = n % 100;
  const form = n === 1 ? one : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? few : many;
  return `${n} ${form}`;
}

const ATTR_TROPHY_ID = { attack: "atak", defense: "obrona", alchemy: "alchemia", specialty: "zdolnosc" };

/* ---------- „Jak działa walka?” — 6 obrazków ---------- */
export function fightGuideHtml({ open }) {
  const cards = [
    { ico: ICO.shield(), n: 1, t: "Cios zbija najpierw tarczę", s: "Potem zdejmuje karty z Twojej talii wytrzymałości (Twoje życie)." },
    { ico: `<span class="fx-zero">0</span>`, n: 2, t: "Tarcza 0 — to jeszcze nie koniec", s: "Walczysz dalej. Tylko kolejne ciosy bolą bardziej." },
    { ico: ICO.move(), n: 3, t: "Bijecie się na zmianę", s: "Ty → potwór → Ty → potwór…" },
    { ico: ICO.monster(), n: 4, t: "Potwór pada, gdy skończy mu się talia walki", s: "Wygrywasz: złoto, trofeum, reputacja." },
    { ico: ICO.hand(), n: 5, t: "Ty padasz, gdy nie masz kart w talii ani w ręce", s: "Dopiero wtedy walka jest przegrana." },
    { ico: ICO.discard(), n: 6, t: "Zostało potworowi 0–1 kart? Odpędzony", s: "2 karty lub więcej: klęska (trop + faza III tylko do 2 kart)." },
  ];
  return `
    <details class="fx-more" id="fx-guide"${open ? " open" : ""}>
      <summary>Jak działa walka?</summary>
      <div class="fx-guide">${cards
        .map((c) => `<div class="fx-gcard"><span class="fx-gnum">${c.n}</span><span class="fx-gico">${c.ico}</span><strong>${c.t}</strong><span>${c.s}</span></div>`)
        .join("")}</div>
      <p class="fx-line"><span class="fx-line__ico">${ICO.trophy()}</span>Trofea zdobywasz: pokonując potwora, pokonując innego wiedźmina albo medytując przy atrybucie na V.</p>
    </details>`;
}

/* ---------- „Co możesz użyć” ---------- */
function useItems(p, { hasTrail, terrainLabel, trailIco }) {
  const items = [];
  const sid = p.schoolId;
  const spec = SCHOOL_SPECIALTIES.find((s) => s.id === sid);
  if (spec) {
    items.push({
      art: SCHOOL_ICON[sid] ? SCHOOL_ICON[sid]() : ICO.shield(),
      title: "Zdolność szkoły",
      cap: "raz na walkę",
      tip: `<strong>${esc(spec.name)}.</strong> ${esc(spec.body)}${spec.levels ? `<br><span class="fx-sub">${esc(spec.levels)}</span>` : ""}`,
    });
  }
  for (const id of p.schoolTrophies || []) {
    const t = SCHOOL_TROPHIES.find((x) => x.id === id);
    if (!t) continue;
    items.push({
      art: `<img src="./img/trophy-cards/back-${id}.webp" alt="" decoding="async" />`,
      title: `Trofeum: ${esc(t.name.replace("Szkoła ", ""))}`,
      cap: t.effect.startsWith("Raz") ? "raz na walkę" : "w każdej turze",
      tip: esc(t.effect),
    });
  }
  for (const id of p.attrTrophies || []) {
    const key = ATTR_TROPHY_ID[id] || id;
    const t = ATTRIBUTE_TROPHIES.find((x) => x.id === key);
    if (!t) continue;
    items.push({
      art: `<img src="./img/trophy-cards/${key}.jpg" alt="" decoding="async" />`,
      title: `Trofeum: ${esc(t.name)}`,
      cap: t.effect.startsWith("Raz") ? "raz na walkę" : t.effect.startsWith("W każdej") ? "w każdej turze" : "po zdolności",
      tip: esc(t.effect),
    });
  }
  const el = p.elixirs || 0;
  const elixirCap = Math.min(4, p.attrs?.alchemy || 1);
  items.push({
    art: ICO.elixir(),
    title: el ? pl(el, "eliksir", "eliksiry", "eliksirów") : "Eliksiry",
    cap: `łącznie najwyżej ${elixirCap} w walce`,
    tip: `Wypijasz je przed zagraniem kart. W całej walce zużyjesz najwyżej tyle eliksirów, ile pokazuje tor alchemii (${elixirCap}; na poziomie V nadal 4). Liczba kart eliksirów w ręce: ${el || "sprawdź przy planszetce"}.`,
    dim: !el,
  });
  items.push({
    art: trailIco || ICO.wild(),
    title: hasTrail ? "Żeton tropu" : "Brak tropu",
    cap: hasTrail ? "zaczynasz Ty" : "zaczyna potwór",
    tip: hasTrail
      ? `Masz trop terenu „${esc(terrainLabel)}” — pierwszą turę walki masz Ty.`
      : `Bez żetonu tropu tego terenu (${esc(terrainLabel)}) najpierw tura potwora.`,
    dim: !hasTrail,
  });
  return items;
}

export function fightUseHtml(p, ctx) {
  const items = useItems(p, ctx);
  return `
    <section class="fx-use" aria-label="Co możesz użyć">
      <h3 class="fx-h">Co możesz użyć</h3>
      <div class="fx-use__row">${items
        .map(
          (it, i) => `<button type="button" class="fx-use__i${it.dim ? " is-dim" : ""}" data-fx-tip="${i}" aria-expanded="false">
            <span class="fx-use__art">${it.art}</span>
            <strong>${it.title}</strong><span class="fx-use__cap">${it.cap}</span></button>`
        )
        .join("")}</div>
      <p class="fx-use__tip" id="fx-tip" hidden></p>
    </section>
    <template id="fx-tips">${items.map((it) => `<i>${it.tip}</i>`).join("")}</template>`;
}

export function bindFightUse(root) {
  const tipEl = root.querySelector("#fx-tip");
  const tips = [...(root.querySelector("#fx-tips")?.content.querySelectorAll("i") || [])];
  root.querySelectorAll("[data-fx-tip]").forEach((b) =>
    b.addEventListener("click", () => {
      const on = b.getAttribute("aria-expanded") === "true";
      root.querySelectorAll("[data-fx-tip]").forEach((x) => x.setAttribute("aria-expanded", "false"));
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

/* ---------- Wyniki walk ---------- */
function gainTile({ ico, big, cap, done, name }) {
  return `<div class="fx-gain${done === false ? " is-off" : ""}">
    <span class="fx-gain__ico">${ico}</span>
    <strong>${big}</strong>
    <span class="fx-gain__cap">${cap}${name ? ` · ${esc(name)}` : ""}</span>
    ${done == null ? "" : `<span class="fx-gain__ok">${done ? "dopisane ✓" : "cofnięte"}</span>`}
  </div>`;
}

/** Kafle zysków z „ledgera” (złoto, reputacja) + zmęczenie. */
export function ledgerTilesHtml(l, roster) {
  if (!l) return "";
  const tiles = [];
  if (l.gold) {
    tiles.push(gainTile({ ico: ICO.gold(), big: `+${l.gold.amount} złota`, cap: "z banku", done: l.applied, name: roster[l.gold.idx]?.name }));
  }
  if (l.rep) {
    tiles.push(gainTile({ ico: ICO.reputation(), big: `Reputacja ${l.rep.before} → ${l.rep.after}`, cap: "tor reputacji", done: l.applied, name: roster[l.rep.idx]?.name }));
  }
  if (!tiles.length) return "";
  const won = l.applied && l.rep && l.rep.after >= 4;
  return `<div class="fx-gains">${tiles.join("")}</div>
    ${won ? `<p class="fx-win">4. reputacja — wygrana! Koniec rozgrywki.</p>` : ""}
    <p class="fx-undo"><button type="button" class="btn btn-secondary" id="ledger-toggle">${l.applied ? "Cofnij" : "Dopisz ponownie"}</button></p>`;
}

/** Zmęczenie jako krok do odhaczenia (tracker nie zdejmuje kart). */
export function fatigueStep(l) {
  if (!l?.rep || !l.applied) return null;
  const n = fatigueForReputation(l.rep.after);
  if (!n) return null;
  return { id: "fatigue", ico: ICO.fatigue(), text: `Zmęczenie: usuń z gry ${pl(n, "kartę", "karty", "kart")} akcji.` };
}

/** Kroki z obrazkami, które się odhacza (stan w obj.done). */
export function stepsHtml(steps, done = {}) {
  return `<ol class="fx-steps">${steps
    .map(
      (s) => `<li class="fx-step${done[s.id] ? " is-done" : ""}">
        <label><input type="checkbox" data-fx-step="${s.id}"${done[s.id] ? " checked" : ""} />
        <span class="fx-step__ico">${s.ico}</span><span class="fx-step__txt">${s.text}</span></label></li>`
    )
    .join("")}</ol>`;
}

export function bindSteps(root, doneObj, save) {
  root.querySelectorAll("[data-fx-step]").forEach((cb) =>
    cb.addEventListener("change", () => {
      doneObj[cb.getAttribute("data-fx-step")] = cb.checked;
      cb.closest(".fx-step")?.classList.toggle("is-done", cb.checked);
      save();
    })
  );
}

export function sectionHtml(title, inner) {
  return `<section class="fx-sec"><h3 class="fx-h">${title}</h3>${inner}</section>`;
}

/** Wynik walki z potworem. */
export function monsterResultHtml(plan, { roster, locName, terrainIco, spawnPickerHtml, spawnReady, exception45 }) {
  const done = (plan.done = plan.done || {});
  const steps = [];
  if (plan.kind === "defeat") {
    steps.push({ id: "tok", ico: ICO.monster(), text: `Zdejmij żeton potwora z pola <strong>${esc(locName)}</strong> i odłóż do pudełka.` });
    if (!plan.solo) steps.push({ id: "card", ico: ICO.trophy(), text: "Odwróć kartę potwora, przeczytaj opis i wsuń pod planszetkę jako trofeum." });
    else steps.push({ id: "card", ico: ICO.trophy(), text: "Weź trofeum (solo)." });
    steps.push({ id: "area", ico: terrainIco, text: "Jego żeton obszaru, tropy i zadania tropienia wracają zakryte do stosów — przetasuj je." });
  } else if (plan.kind === "drive") {
    steps.push({ id: "tok", ico: ICO.monster(), text: `Zdejmij żeton z pola <strong>${esc(locName)}</strong> na stos odpędzonych.` });
    steps.push({ id: "card", ico: ICO.discard(), text: "Kartę potwora połóż na wspólny stos odrzuconych potworów." });
    steps.push({ id: "cost0", ico: ICO.cardBlue(), text: "Weź 1 kartę kosztu 0 z puli na swój stos odrzuconych." });
  } else {
    steps.push({ id: "stay", ico: ICO.monster(), text: `Potwór zostaje na polu <strong>${esc(locName)}</strong> z pełną talią walki.` });
    steps.push({ id: "trail", ico: terrainIco, text: `Weź żeton tropu terenu „${esc(plan.terrainLabel || "")}”, jeśli go nie masz.` });
    steps.push({ id: "cost0", ico: ICO.cardBlue(), text: "Weź 1 kartę kosztu 0 na swój stos odrzuconych." });
    steps.push({ id: "p3", ico: ICO.hand(), text: "W fazie III dobierzesz tylko do 2 kart (zamiast 3)." });
  }
  const fat = fatigueStep(plan.ledger);
  if (fat) steps.push(fat);
  if (!plan.won) steps.push({ id: "after", ico: ICO.shield(), text: "Przetasuj karty walki potworów; talia + odrzucone + <strong>ręka</strong> = nowa talia akcji; tarcza = obrona." });
  const tone = plan.kind === "loss" ? "bad" : plan.kind === "drive" ? "mid" : "good";
  const gains = ledgerTilesHtml(plan.ledger, roster);
  const spawn = plan.needsSpawn
    ? sectionHtml(
        "Nowy potwór",
        `<div class="fx-spawn">
          <div class="fx-spawn__lv"><span>poziom</span><b>${esc(plan.spawnLevel)}</b></div>
          <div class="fx-spawn__ter"><span class="fx-spawn__ico">${terrainIco}</span><span>${esc(plan.terrainLabel || "")}</span></div>
          <div class="fx-spawn__pick">${spawnPickerHtml}</div>
        </div>
        <p class="fx-line">Dobierz żeton obszaru tego terenu i wpisz jego numer. Pusty stos → nowy z odpędzonych.${exception45 ? " Dodatkowy żeton I z boku planszy wchodzi zamiast poziomu II — weź go ze stosu obok planszy." : ""}</p>
        <p class="fx-line">${!spawnReady ? "Wpisz numer, żeby przejść dalej. " : ""}<button type="button" class="fx-skip" data-fx-skip>Pomiń nowego potwora</button></p>`
      )
    : "";
  return `
    <div class="fx-result fx-result--${tone}">
      ${gains ? sectionHtml("Zyski", gains) : ""}
      ${sectionHtml("Co zrobić na planszy", stepsHtml(steps, done))}
      ${spawn}
    </div>`;
}

/** Wynik walki z wiedźminem. */
export function witcherResultHtml(plan, { roster, oppSchoolName }) {
  const done = (plan.done = plan.done || {});
  const win = plan.kind === "win";
  const steps = [];
  if (win) {
    if (plan.trophy === "duplicate") {
      steps.push({ id: "tro", ico: ICO.trophy(), text: `Trofeum „<strong>${esc(oppSchoolName)}</strong>” już masz — nie bierzesz drugiego, bez reputacji i zmęczenia.` });
    } else {
      steps.push({ id: "tro", ico: ICO.trophy(), text: `Weź trofeum: <strong>${esc(oppSchoolName)}</strong>, przeczytaj je głośno i wsuń pod górną krawędź planszetki.` });
    }
    steps.push({ id: "def", ico: ICO.cardBlue(), text: `${esc(plan.loserName)} (obrońca): karta kosztu 0, przetasuj talię akcji i dobierz 3 karty.` });
  } else {
    steps.push({ id: "win", ico: ICO.hand(), text: `${esc(plan.winnerName)} (obrońca): przetasuj talię akcji i dobierz 4 karty.` });
    steps.push({ id: "los", ico: ICO.cardBlue(), text: `${esc(plan.loserName)} (atakujący): weź kartę kosztu 0; w fazie III dobierzesz tylko do 2 kart.` });
  }
  const fat = fatigueStep(plan.ledger);
  if (fat) steps.push(fat);
  if ((roster || []).length > 2) steps.push({ id: "bets", ico: ICO.gold(), text: "Zakłady (jeśli były): kto postawił na przegranego, traci żeton; kto trafił, dostaje tyle złota co zwycięzca." });
  steps.push({ id: "both", ico: ICO.shield(), text: "Obaj: tarcza = obrona, wszystkie karty akcji w jedną nową talię. Na polu zostaje żeton zamkniętej karczmy." });
  const gains = ledgerTilesHtml(plan.ledger, roster);
  return `
    <div class="fx-result fx-result--${win ? "good" : "mid"}">
      <p class="fx-line"><strong>${esc(plan.winnerName)} wygrywa jako ${win ? "atakujący" : "obrońca"}.</strong></p>
      ${gains ? sectionHtml("Zyski", gains) : ""}
      ${sectionHtml("Co zrobić", stepsHtml(steps, done))}
    </div>`;
}
