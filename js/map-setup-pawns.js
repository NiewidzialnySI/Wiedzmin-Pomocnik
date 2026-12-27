/**
 * Krok przygotowania stołu — żetony reputacji (0) i figurki na obszarach szkół.
 */

import { locById } from "./map-data.js";
import { schoolStartId } from "./map-data.js";
import { escapeHtmlLite } from "./player-state.js";
import { SCHOOLS } from "./sources.js";
import { SCHOOL_COLOR } from "./player-console.js";
import { schoolRepTokenSrc } from "./map-prep-pawns.js";
import { schoolFigureSrc } from "./pawn-base.js";

function schoolById(id) {
  return SCHOOLS.find((s) => s.id === id) || SCHOOLS[0];
}

export function mapPawnsPrepCopy() {
  return {
    title: "Żetony i figurki na mapie",
    lead: "Połóż żeton szkoły na polu <strong>0</strong> toru reputacji (lewy dolny róg mapy). Figurki wiedźminów ustaw na obszarach startowych szkół — jak na podglądzie.",
  };
}

export function mapPawnsRosterHintHtml(roster) {
  return (roster || [])
    .map((p, i) => {
      const sid = p.schoolId || SCHOOLS[0].id;
      const school = schoolById(sid);
      const start = locById(schoolStartId(sid));
      const where = start?.name || "—";
      return `<li><strong>${escapeHtmlLite(p.name || `Gracz ${i + 1}`)}</strong> · ${escapeHtmlLite(school.short)} → ${escapeHtmlLite(where)}</li>`;
    })
    .join("");
}

function medalSrc(id) {
  return `./img/schools/${id}.webp?v=11`;
}

export function mapPawnsPrepPanelHtml({ roster }) {
  const chips = (roster || [])
    .map((p, i) => {
      const sid = p.schoolId || SCHOOLS[0].id;
      const school = schoolById(sid);
      const start = locById(schoolStartId(sid));
      const col = SCHOOL_COLOR[sid] || "#b8923e";
      return `
        <li class="pawn-chip" style="--c:${col}">
          <span class="pawn-chip__head"><img class="pawn-chip__medal" src="${medalSrc(sid)}" alt="" width="44" height="44" decoding="async" />
          <span class="pawn-chip__who"><strong>${escapeHtmlLite(p.name || `Gracz ${i + 1}`)}</strong><small>${escapeHtmlLite(school.short)}</small></span></span>
          <span class="pawn-chip__row"><img class="pawn-chip__rep" src="${schoolRepTokenSrc(sid)}" alt="" decoding="async" /><span class="pawn-chip__arrow" aria-hidden="true">→</span><span class="pawn-chip__where">tor reputacji, pole <b>0</b></span></span>
          <span class="pawn-chip__row"><span class="pawn-chip__fig"><img src="${schoolFigureSrc(sid)}" alt="" decoding="async" /><i></i></span><span class="pawn-chip__arrow" aria-hidden="true">→</span><span class="pawn-chip__where">${escapeHtmlLite(start?.name || "—")}</span></span>
        </li>`;
    })
    .join("");
  return `
    <div class="map-pawns-prep-caption">
      <ul class="pawn-chips">${chips}</ul>
      <p class="pawn-caption"><strong>Żeton szkoły</strong> na pole <strong>0</strong> toru reputacji (lewy dolny róg mapy), <strong>figurkę</strong> na obszar startowy szkoły.</p>
    </div>`;
}
