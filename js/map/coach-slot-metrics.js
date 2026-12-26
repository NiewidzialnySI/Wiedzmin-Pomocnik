import { ACTION_CARD_ASPECT_H, ACTION_CARD_ASPECT_W } from "../school-action-deck-prep.js";
import { ACTION_DECK_SLOT_ID, actionDeckLipSvgRect } from "./wood-card-layout.js";
import { MAP_SLOT, queryMapSlot } from "./slot-registry.js";
import { projectSvgElementToHost } from "./svg-projection.js";

export function queryActionDeckSlot(searchRoot) {
  if (!searchRoot) return null;
  return (
    queryMapSlot(searchRoot, MAP_SLOT.ACTION_POOL) ||
    searchRoot.querySelector(".map-action-deck-slot") ||
    searchRoot.querySelector(`.map-card-slot[data-slot="${ACTION_DECK_SLOT_ID}"]`)
  );
}

export function queryActionDeckLip(searchRoot) {
  const slot = queryActionDeckSlot(searchRoot);
  return (
    slot?.querySelector(".map-action-deck-lip") ||
    slot?.querySelector(".map-card-slot-lip") ||
    null
  );
}

function resolveMapWrap(layerOrRoot) {
  return (
    layerOrRoot?.closest?.(".map-wrap") ||
    layerOrRoot?.querySelector?.(".map-wrap") ||
    null
  );
}

function pickSlotGeom(slotEl, metric) {
  if (!slotEl) return null;
  const lip = slotEl.querySelector?.(".map-card-slot-lip");
  const well = slotEl.querySelector?.(".map-card-slot-well");
  if (metric === "lip" && lip) return lip;
  if (metric === "well" && well) return well;
  return well || lip || slotEl;
}

/** Px w overlay / map-wrap; geometria z getBBox + getScreenCTM. */
function measureSvgGeomInLayer(positionRoot, geomEl) {
  if (!positionRoot || !geomEl) return null;
  const svg = geomEl.ownerSVGElement;
  if (!svg || typeof geomEl.getBBox !== "function") return null;

  let bb;
  try {
    bb = geomEl.getBBox();
  } catch {
    return null;
  }
  if (!(bb.width > 0) || !(bb.height > 0)) return null;

  const ctm = geomEl.getScreenCTM?.();
  if (!ctm) return null;

  const pt = svg.createSVGPoint();
  const layerR = positionRoot.getBoundingClientRect();
  const corners = [
    [bb.x, bb.y],
    [bb.x + bb.width, bb.y],
    [bb.x + bb.width, bb.y + bb.height],
    [bb.x, bb.y + bb.height],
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

/** Fallback: lip talii akcji z viewBox (np. x=134.95, w=21.95). */
function measureActionDeckLipFromViewBox(mapWrap, positionRoot) {
  const svg = mapWrap?.querySelector?.(".map-svg");
  if (!svg || !positionRoot) return null;
  const ctm = svg.getScreenCTM?.();
  if (!ctm) return null;

  const { x, y, w, h } = actionDeckLipSvgRect();
  const pt = svg.createSVGPoint();
  const layerR = positionRoot.getBoundingClientRect();
  const corners = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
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
    height: targetR.height,
  };
}

export function measureSlotBoxInLayer(positionRoot, slotEl, { metric = "lip" } = {}) {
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

/**
 * Pole wspólnej talii — dokładnie prostokąt `.map-card-slot-lip`.
 * @param {HTMLElement} positionRoot — overlay (`getMapPositionRoot`)
 * @param {ParentNode} searchRoot — preview / map-wrap (szukanie slotu)
 */
/**
 * Duży stos tasowania po lewej od planszy (ta sama geometria co `layoutMainDeck`).
 * @returns {{ portraitW: number, portraitH: number, x0Base: number, y0Base: number }|null}
 */
export function coachLeftShufflePadBox(positionRoot, preview) {
  const mapWrap = preview?.querySelector?.(".map-wrap");
  if (!positionRoot || !mapWrap) return null;
  const origin = positionRoot.getBoundingClientRect();
  const svg = mapWrap.querySelector(".map-svg");
  const united = svg?.querySelector(".map-board-united");
  const boardEl = united || svg;
  const boardScreen = boardEl?.getBoundingClientRect();
  if (!boardScreen?.width || origin.width < 8) return null;

  const aspect = ACTION_CARD_ASPECT_W / ACTION_CARD_ASPECT_H;
  const gap = 10;
  const pad = 6;
  const boardTop = boardScreen.top - origin.top;
  const boardLeft = boardScreen.left - origin.left;
  const boardH = boardScreen.height;
  const mapFace = svg?.querySelector(".map-board-face");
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

export function measureActionDeckLipBox(positionRoot, searchRoot) {
  if (!positionRoot) return null;
  const lip = queryActionDeckLip(searchRoot);
  if (lip) {
    const m = measureSvgGeomInLayer(positionRoot, lip);
    if (m) return m;
  }
  const mapWrap = resolveMapWrap(positionRoot) || resolveMapWrap(searchRoot);
  return mapWrap ? measureActionDeckLipFromViewBox(mapWrap, positionRoot) : null;
}
