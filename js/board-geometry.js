/** Geometria planszetek szkół: środki pól zmierzone kodem na przyciętych skanach (px na skanie).
 *  Rząd I atrybutów i poziomu + krok między rzędami; tarcza „1” + krok. */
export const BOARD = {
  wilk: { w: 1797, h: 761, slots: [[759,587],[925,588],[1093,587],[1262,586]], level: [655,588], shield: [84,588] },
  gryf: { w: 1776, h: 755, slots: [[748,584],[912,584],[1078,584],[1244,584]], level: [647,585], shield: [81,583] },
  kot: { w: 1784, h: 744, slots: [[739,586],[902,586],[1067,587],[1231,586]], level: [639,586], shield: [79,585] },
  zmija: { w: 1790, h: 755, slots: [[753,584],[918,583],[1085,583],[1252,582]], level: [651,584], shield: [82,585] },
  niedzwiedz: { w: 1797, h: 761, slots: [[751,595],[918,595],[1086,595],[1254,595]], level: [649,594], shield: [76,594] },
};

export const ROW_STEP = 96.6;
export const SHIELD_ZERO_DY = 81;
export const ATTR_ORDER = ["attack", "defense", "alchemy", "specialty"];

/** Środek klocka atrybutu (value 1-5) na skanie szkoły. */
export function attrPos(sid, attrId, value) {
  const g = BOARD[sid] || BOARD.niedzwiedz;
  const i = Math.max(0, ATTR_ORDER.indexOf(attrId));
  const [x, y] = g.slots[i];
  return [x, y - (Math.max(1, Math.min(5, value)) - 1) * ROW_STEP];
}
export function levelPos(sid, value) {
  const g = BOARD[sid] || BOARD.niedzwiedz;
  return [g.level[0], g.level[1] - (Math.max(1, Math.min(5, value)) - 1) * ROW_STEP];
}
/** Tarcza 0-4: „1” to zmierzone pole, 0 jest niżej. */
export function shieldPos(sid, n) {
  const g = BOARD[sid] || BOARD.niedzwiedz;
  const [x, y] = g.shield;
  return [x, n <= 0 ? y + SHIELD_ZERO_DY : y - (n - 1) * ROW_STEP];
}
