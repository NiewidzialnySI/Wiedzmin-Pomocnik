/** Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości,
 *  a dotknięcie podświetlonego pola podnosi atrybut (koszt zależy od trybu). */
import { BOARD, attrPos, levelPos, shieldPos, ATTR_ORDER } from "./board-geometry.js";
import { SCHOOL_COLOR } from "./player-console.js";
import { ensureCombatTrack, applyFieldChange, levelUpStatus, autoLevelUp, ATTR_KEYS } from "./player-state.js";

export const PB_MODES = {
  school: { title: "Trening w szkole", note: (v) => `Płacisz złoto równe poziomowi docelowemu (${v + 1} zł → poziom ${v + 1}).` },
  free: { title: "Darmowy trening", note: () => "Podnieś atrybut o 1, jeśli nie jest wyższy niż poziom wiedźmina." },
  reward: { title: "Nagroda: +1 atrybut", note: () => "Nagroda = tylko 1 podniesienie o 1, bez kosztu. Ogranicza ją wyłącznie poziom V (s. 16 i FAQ 7) — poziom wiedźmina nie." },
  manual: { title: "Twoja planszetka", note: () => "Przesuń klocek o 1 (bez kosztu)." },
};

function pct(v, t) {
  return `${((v / t) * 100).toFixed(2)}%`;
}

function canRaise(p, id, mode, ownSchool, used = false) {
  const cur = p.attrs[id] || 1;
  if (cur >= 5) return { ok: false, why: mode === "reward" ? "już na V — nagroda przepada (FAQ 7)" : "już na V" };
  if (used && mode !== "manual") return { ok: false, why: mode === "reward" ? "nagroda już wykorzystana" : "akcja obszaru już wykonana (raz na turę)" };
  const level = p.attrs.level || 1;
  if (mode === "school") {
    if (id === "specialty" && !ownSchool) return { ok: false, why: "specjalność tylko w swojej szkole" };
    const cost = cur + 1;
    if ((p.gold || 0) < cost) return { ok: false, why: `brak złota (${p.gold || 0}/${cost})` };
    return { ok: true, cost };
  }
  if (mode === "free" && cur > level) return { ok: false, why: `atrybut ${cur} > poziom ${level}` };
  return { ok: true, cost: 0 };
}

const ROMAN = ["", "I", "II", "III", "IV", "V"];
const ATTR_LABEL = { attack: "Atak", defense: "Obrona", alchemy: "Alchemia", specialty: "Specjalność" };
const ATTR_VERB = { attack: "atak", defense: "obronę", alchemy: "alchemię", specialty: "specjalność" };

/** Migawka do cofnięcia jednego kroku (zapisywana w state.turn.attrs.undo). */
export function snapshotAttrs(p) {
  return { attrs: { ...p.attrs }, shield: p.shield, gold: p.gold, elixirs: p.elixirs || 0 };
}

export function playerBoardHtml(p, { mode = "manual", ownSchool = true, focus = null, undo = null, reset = false, gain = null, used = false } = {}) {
  ensureCombatTrack(p);
  const sid = p.schoolId && BOARD[p.schoolId] ? p.schoolId : "niedzwiedz";
  const g = BOARD[sid];
  const col = SCHOOL_COLOR[sid] || "#b8923e";
  const at = ([x, y]) => `left:${pct(x, g.w)};top:${pct(y, g.h)}`;
  const cubes = ATTR_ORDER.map((id) => `<i class="pc-cube${focus && focus !== id ? " is-dim" : ""}" data-cube="${id}" style="${at(attrPos(sid, id, p.attrs[id] || 1))}"></i>`).join("");
  const track = focus
    ? [1, 2, 3, 4, 5].map((v) => `<i class="pb-slot${v === (p.attrs[focus] || 1) ? " is-cur" : v === (p.attrs[focus] || 1) + 1 ? " is-next" : ""}" style="${at(attrPos(sid, focus, v))}"></i>`).join("")
    : "";
  const level = `<i class="pc-cube pc-cube--lvl${focus ? " is-dim" : ""}" data-cube="level" style="${at(levelPos(sid, p.attrs.level || 1))}"></i>`;
  const shield = `<i class="pc-shield${focus && focus !== "defense" ? " is-dim" : ""}" data-cube="shield" style="${at(shieldPos(sid, Math.min(4, p.shield ?? p.attrs.defense)))}"></i>`;
  const ghosts = ATTR_KEYS.map((a) => {
    const cur = p.attrs[a.id] || 1;
    const r = canRaise(p, a.id, mode, ownSchool, used);
    if (cur >= 5 || (focus && focus !== a.id)) return "";
    return `<button type="button" class="pb-up${r.ok ? "" : " is-off"}" data-pb-up="${a.id}" style="${at(attrPos(sid, a.id, cur + 1))}" aria-label="+1 ${a.label}">+</button>`;
  }).join("");
  const lv = levelUpStatus(p);
  const lvGhost = !focus && (p.attrs.level || 1) < 5 ? `<button type="button" class="pb-up pb-up--lvl${lv.can ? "" : " is-off"}" data-pb-level style="${at(levelPos(sid, (p.attrs.level || 1) + 1))}" aria-label="Awans">+</button>` : "";
  const chips = ATTR_KEYS.map((a) => {
    const cur = p.attrs[a.id] || 1;
    const r = canRaise(p, a.id, mode, ownSchool, used);
    const cap = cur >= 5 ? "V — maks." : r.ok ? (mode === "school" ? `−${r.cost} zł` : "+1") : r.why;
    return `<button type="button" class="pb-chip${r.ok ? "" : " is-off"}" data-pb-up="${a.id}"><b>${a.label} ${ROMAN[cur]}</b><span>${r.ok ? "→ " + ROMAN[cur + 1] + " · " + cap : cap}</span></button>`;
  }).join("");
  const lvChip = `<button type="button" class="pb-chip${lv.can ? "" : " is-off"}" data-pb-level><b>Poziom ${ROMAN[p.attrs.level || 1]}</b><span>${lv.can ? "→ awans" : "awans zablokowany"}</span></button>`;
  const m = PB_MODES[mode] || PB_MODES.manual;
  const undoBtn = `<div class="pb-undo-row"><button type="button" class="pb-undo" data-pb-undo${undo ? "" : " disabled"}>↶ Cofnij</button><button type="button" class="pb-undo" data-pb-reset${reset ? "" : " disabled"}>⟲ Przywróć stan początkowy</button></div>`;
  const gx = gain === "elixir" ? { elixir: true } : gain || {};
  const gainHtml = (gx.level
    ? `<div class="pb-gain pb-gain--lvl"><div><b>Awans: poziom ${ROMAN[gx.level.to]}!</b><span>Wszystkie atrybuty są wyżej niż poziom — awansujesz od razu (s. 10). Dobierz ${gx.level.draw} ${gx.level.draw === 1 ? "kartę" : "karty"} z talii akcji.</span></div></div>`
    : "") + (gx.elixir
    ? `<div class="pb-gain"><img src="./img/cards/elixir-back.webp" alt="Karta eliksiru" /><div><b>Dobierz 1 eliksir</b><span>Masz ${p.elixirs || 0}/4 eliksirów</span></div></div>`
    : "") + (gx.shield != null
    ? `<div class="pb-gain"><div><b>Tarcza +1</b><span>Przesuń klocek tarczy na ${gx.shield} (nie wyżej niż obrona ${p.attrs.defense}).</span></div></div>`
    : "");
  let panel;
  if (focus) {
    const cur = p.attrs[focus] || 1;
    const level = p.attrs.level || 1;
    const r = canRaise(p, focus, mode, ownSchool, used);
    const lab = ATTR_LABEL[focus];
    const cond = mode === "free"
      ? `<p class="pb-cond ${r.ok ? "is-ok" : "is-no"}"><span class="pb-cond__mark">${r.ok ? "✓" : "✕"}</span><span>${lab} <b>${ROMAN[cur]}</b> ${cur <= level ? "≤" : ">"} poziom <b>${ROMAN[level]}</b><br>${r.ok ? "możesz trenować za darmo" : r.why === "już na V" ? "atrybut jest już na V" : "najpierw awansuj poziom wiedźmina"}</span></p>`
      : `<p class="pb-cond ${r.ok ? "is-ok" : "is-no"}"><span class="pb-cond__mark">${r.ok ? "✓" : "✕"}</span><span>${r.ok ? m.note(cur - 1) : r.why}</span></p>`;
    const extra = focus === "alchemy" ? `<p class="pb-hint">Przy każdym podniesieniu alchemii dobierasz 1 eliksir.</p>` : focus === "defense" ? `<p class="pb-hint">Obrona podnosi też klocek tarczy.</p>` : "";
    const btn = cur >= 5 ? "" : `<button type="button" class="btn btn-primary pb-go${r.ok ? "" : " is-off"}" data-pb-up="${focus}">Podnieś ${ATTR_VERB[focus]} → ${ROMAN[cur + 1]}</button>`;
    panel = `<div class="pb-panel"><h3>${lab} ${ROMAN[cur]}</h3>${undoBtn}${gainHtml}${cond}${extra}${btn}</div>`;
  } else {
    const coins = mode === "school" ? `<p class="pb-hint pb-hint--coins">Koszt: ${[1, 2, 3, 4].map((n) => `<span class="pb-coin">${n}</span>`).join("")} = złoto równe nowemu poziomowi atrybutu. Masz: <b>${p.gold ?? 0} zł</b></p>` : "";
    const legend = `<details class="pb-legend"><summary>Co dają znaki na planszetce?</summary><ul>
      <li><b>Atak</b> (+1…+4): ile kart dobierasz na koniec swojej tury walki. Przy awansie atrybutu nie dostajesz nic od razu.</li>
      <li><b>Obrona</b> (1…4) i znak <b>↑ tarcza</b>: podnosząc obronę na II, III, IV lub V od razu podnosisz tarczę o 1.</li>
      <li><b>Alchemia</b> (1…4) i znak <b>↑ + eliksir</b>: podnosząc alchemię na II–V od razu dobierasz 1 kartę eliksiru (limit 4). Liczba to ile eliksirów zużyjesz w walce.</li>
      <li><b>Zdolność szkoły</b>: znaki w ostatniej kolumnie opisują zdolność na danym poziomie — działa tylko ten, na którym stoisz. Nic nie dostajesz od razu.</li>
      <li><b>Poziom</b> (lewa kolumna, znak ↑ + karta): awans na II i III — dobierz 1 kartę z talii akcji, na IV i V — 2 karty.</li>
    </ul></details>`;
    panel = `<div class="pb-panel"><h3>${m.title}</h3>${undoBtn}${gainHtml}${coins}<div class="pb-chips">${chips}${lvChip}</div>${legend}</div>`;
  }
  return `
  <div class="pb${focus ? " pb--focus" : ""}" style="--pc-col:${col};--ratio:${(g.w / g.h).toFixed(4)}">
    <p class="pb-note">${m.note(Math.min(...ATTR_KEYS.map((a) => p.attrs[a.id] || 1)))} Złoto: <strong>${p.gold ?? 0}</strong>. Tarcza: <strong>${p.shield ?? p.attrs.defense}</strong>.</p>
    <div class="pb-wrap"><div class="pb-board"><img src="./img/planszetki/${sid}.jpg" alt="Planszetka" />${track}${cubes}${level}${shield}${ghosts}${lvGhost}</div></div>
    ${panel}
  </div>`;
}

export function bindPlayerBoard(root, p, { mode = "manual", ownSchool = true, onChange, onMessage, onBefore, onUndo, onReset, onGain, onRaised, used = false } = {}) {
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
      if (id === "defense") p.shield = Math.min(p.attrs.defense, (p.shield ?? p.attrs.defense - 1) + 1);
      res = { ok: true };
      if (mode === "reward") res.level = autoLevelUp(p);
    }
    if (!res.ok) return onMessage?.(res.reason);
    lvl = res.level || null;
    // Podniesienie alchemii: zawsze 1 eliksir (szkoła robi to już w applyFieldChange); ręczna poprawka nie daje eliksiru.
    if (id === "alchemy" && mode !== "manual" && mode !== "school" && (p.elixirs || 0) < 4) p.elixirs = (p.elixirs || 0) + 1;
    const gained = id === "alchemy" && mode !== "manual" && (p.elixirs || 0) > elBefore;
    const shieldGain = id === "defense" && mode !== "manual" ? p.shield : null;
    onBefore?.(before);
    onRaised?.();
    onGain?.(gained || lvl || shieldGain != null ? { elixir: gained, level: lvl, shield: shieldGain } : null);
    // klocek przesuwa się o jedno pole, potem odświeżamy ekran
    const sid = p.schoolId && BOARD[p.schoolId] ? p.schoolId : "niedzwiedz";
    const g = BOARD[sid];
    const move = (key, [x, y]) => {
      const el = root.querySelector(`[data-cube="${key}"]`);
      if (el) { el.classList.add("is-sliding"); el.style.left = pct(x, g.w); el.style.top = pct(y, g.h); }
    };
    move(id, attrPos(sid, id, p.attrs[id]));
    if (id === "defense") move("shield", shieldPos(sid, Math.min(4, p.shield ?? p.attrs.defense)));
    setTimeout(() => onChange?.(), 650);
  };
  root.querySelectorAll("[data-pb-up]").forEach((b) => b.addEventListener("click", () => raise(b.getAttribute("data-pb-up"))));
  root.querySelectorAll("[data-pb-undo]").forEach((b) => b.addEventListener("click", () => onUndo?.()));
  root.querySelectorAll("[data-pb-reset]").forEach((b) => b.addEventListener("click", () => onReset?.()));
  root.querySelectorAll("[data-pb-level]").forEach((b) =>
    b.addEventListener("click", () => {
      const before = snapshotAttrs(p);
      const res = applyFieldChange(p, "level:up");
      if (!res.ok) return onMessage?.(res.reason);
      onBefore?.(before);
      onGain?.({ level: res.level });
      onChange?.();
    })
  );
}
