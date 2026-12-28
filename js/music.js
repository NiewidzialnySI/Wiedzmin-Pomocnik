// Muzyka w tle: lutnia „Medieval: The Old Tower Inn” (RandomMind, CC0, OpenGameArt.org),
// ogień (PagDev, CC0, OpenGameArt.org) i przyciszony gwar rozmów z barów (archive.org:
// SSE Library: AMBIENCE, The Designer's Choice — oba CC0; ostre stuki są wygaszane).
// Miks: scripts/mix-tavern-audio.py. Pętla ok. 50 s bez szwu.

const KEY = "wiedzmin-muzyka";
const VOLUME = 0.175;

let audio = null;
let armed = false;

export function musicWanted() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function getAudio() {
  if (!audio) {
    audio = new Audio();
    // ogg (Vorbis) zapętla się bez przerwy; mp3 jako zapas (Safari)
    const ogg = document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"');
    audio.src = ogg ? "./audio/tawerna.ogg" : "./audio/tawerna.mp3";
    audio.loop = true;
    audio.preload = "none";
    audio.volume = VOLUME;
  }
  return audio;
}

function paint() {
  const on = musicWanted();
  document.querySelectorAll("[data-music-toggle]").forEach((b) => {
    b.classList.toggle("is-off", !on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.title = on ? "Wyłącz muzykę" : "Włącz muzykę";
    const t = b.querySelector(".music-label");
    if (t) t.textContent = on ? "Muzyka" : "Cisza";
  });
}

function tryPlay() {
  if (!musicWanted()) return;
  getAudio().play().catch(() => {});
}

export function toggleMusic() {
  const on = !musicWanted();
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  if (on) tryPlay();
  else audio?.pause();
  paint();
}

// Wywołaj raz na starcie: ustawia start przy pierwszym dotknięciu.
export function initMusic() {
  if (armed) return;
  armed = true;
  const start = () => {
    window.removeEventListener("pointerdown", start, true);
    window.removeEventListener("keydown", start, true);
    tryPlay();
  };
  window.addEventListener("pointerdown", start, true);
  window.addEventListener("keydown", start, true);
  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden) audio.pause();
    else tryPlay();
  });
}

export function musicButtonHtml() {
  const on = musicWanted();
  return `<button type="button" class="btn btn-ghost music-btn ${on ? "" : "is-off"}" data-music-toggle aria-pressed="${on}" aria-label="Muzyka" title="${on ? "Wyłącz muzykę" : "Włącz muzykę"}">
    <svg class="music-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor"/><path class="music-slash" d="M3 3l18 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
    <span class="music-label">${on ? "Muzyka" : "Cisza"}</span>
  </button>`;
}

export function bindMusicButtons(root) {
  root.querySelectorAll("[data-music-toggle]").forEach((b) => b.addEventListener("click", toggleMusic));
}
