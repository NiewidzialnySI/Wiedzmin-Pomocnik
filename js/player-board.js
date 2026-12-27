/** Planszetka gracza w turze: klocki na prawdziwym skanie stoją tam, gdzie wskazują wartości,
 *  a dotknięcie podświetlonego pola podnosi atrybut (koszt zależy od trybu). */
import { BOARD, attrPos, levelPos, shieldPos, ATTR_ORDER } from "./board-geometry.js";
import { SCHOOL_COLOR } from "./player-console.js";
import { ensureCombatTrack, applyFieldChange, levelUpStatus, ATTR_KEYS } from "./player-state.js";

export const PB_MODES = {
  school: { title: "Trening w szkole", note: (v) => `Płacisz złoto równe poziomowi docelowemu (${v + 1} zł → poziom ${v + 1}).` },
  free: { title: "Darmowy trening", note: () => "Podnieś atrybut o 1, jeśli nie jest wyższy niż poziom wiedźmina." },
  reward: { title: "Nagroda: +1 atrybut", note: () => "Podnieś wybrany atrybut o 1 (bez kosztu)." },
  manual: { title: "Twoja planszetka", note: () => "Przesuń klocek o 1 (bez kosztu)." },
};

function pct(v, t) {
  return `${((v / t) * 100).toFixed(2)}%`;
}

function canRaise(p, id, mode, ownSchool) {
  const cur = p.attrs[id] || 1;
  if (cur >= 5) return { ok: false, why: "już na V" };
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

export function playerBoardHtml(p, { mode = "manual", ownSchool = true } = {}) {
  ensureCombatTrack(p);
  const sid = p.schoolId && BOARD[p.schoolId] ? p.schoolId : "niedzwiedz";
  const g = BOARD[sid];
  const col = SCHOOL_COLOR[sid] || "#b8923e";
  const at = ([x, y]) => `left:${pct(x, g.w)};top:${pct(y, g.h)}`;
  const cubes = ATTR_ORDER.map((id) => `<i class="pc-cube" style="${at(attrPos(sid, id, p.attrs[id] || 1))}"></i>`).join("");
  const level = `<i class="pc-cube pc-cube--lvl" style="${at(levelPos(sid, p.attrs.level || 1))}"></i>`;
  const shield = `<i class="pc-shield" style="${at(shieldPos(sid, Math.min(4, p.shield ?? p.attrs.defense)))}"></i>`;
  const ghosts = ATTR_KEYS.map((a) => {
    const cur = p.attrs[a.id] || 1;
    const r = canRaise(p, a.id, mode, ownSchool);
    if (cur >= 5) return "";
    return `<button type="button" class="pb-up${r.ok ? "" : " is-off"}" data-pb-up="${a.id}" style="${at(attrPos(sid, a.id, cur + 1))}" aria-label="+1 ${a.label}">+</button>`;
  }).join("");
  const lv = levelUpStatus(p);
  const lvGhost = (p.attrs.level || 1) < 5 ? `<button type="button" class="pb-up pb-up--lvl${lv.can ? "" : " is-off"}" data-pb-level style="${at(levelPos(sid, (p.attrs.level || 1) + 1))}" aria-label="Awans">+</button>` : "";
  const chips = ATTR_KEYS.map((a) => {
    const cur = p.attrs[a.id] || 1;
    const r = canRaise(p, a.id, mode, ownSchool);
    const cap = cur >= 5 ? "V — maks." : r.ok ? (mode === "school" ? `−${r.cost} zł` : "+1") : r.why;
    return `<button type="button" class="pb-chip${r.ok ? "" : " is-off"}" data-pb-up="${a.id}"><b>${a.label} ${["", "I", "II", "III", "IV", "V"][cur]}</b><span>${r.ok ? "→ " + ["", "I", "II", "III", "IV", "V"][cur + 1] + " · " + cap : cap}</span></button>`;
  }).join("");
  const lvChip = `<button type="button" class="pb-chip${lv.can ? "" : " is-off"}" data-pb-level><b>Poziom ${["", "I", "II", "III", "IV", "V"][p.attrs.level || 1]}</b><span>${lv.can ? "→ awans" : "awans zablokowany"}</span></button>`;
  const m = PB_MODES[mode] || PB_MODES.manual;
  return `
  <div class="pb" style="--pc-col:${col};--ratio:${(g.w / g.h).toFixed(4)}">
    <p class="pb-note">${m.note(Math.min(...ATTR_KEYS.map((a) => p.attrs[a.id] || 1)))} Złoto: <strong>${p.gold ?? 0}</strong>. Tarcza: <strong>${p.shield ?? p.attrs.defense}</strong> (rośnie z obroną).</p>
    <div class="pb-wrap"><div class="pb-board"><img src="./img/planszetki/${sid}.jpg" alt="Planszetka" />${cubes}${level}${shield}${ghosts}${lvGhost}</div></div>
    <div class="pb-chips">${chips}${lvChip}</div>
  </div>`;
}

export function bindPlayerBoard(root, p, { mode = "manual", ownSchool = true, onChange, onMessage } = {}) {
  const raise = (id) => {
    const r = canRaise(p, id, mode, ownSchool);
    if (!r.ok) return onMessage?.(r.why);
    let res;
    if (mode === "school") res = applyFieldChange(p, `school:${id}`);
    else if (mode === "free") res = applyFieldChange(p, `attr:${id}`);
    else {
      p.attrs[id] = Math.min(5, (p.attrs[id] || 1) + 1);
      if (id === "defense") p.shield = Math.max(p.shield || 0, p.attrs.defense);
      res = { ok: true };
    }
    if (!res.ok) return onMessage?.(res.reason);
    onChange?.();
  };
  root.querySelectorAll("[data-pb-up]").forEach((b) => b.addEventListener("click", () => raise(b.getAttribute("data-pb-up"))));
  root.querySelectorAll("[data-pb-level]").forEach((b) =>
    b.addEventListener("click", () => {
      const res = applyFieldChange(p, "level:up");
      if (!res.ok) return onMessage?.(res.reason);
      onChange?.();
    })
  );
}
