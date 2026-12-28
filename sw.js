// Service worker.
// - strona (index.html), manifest i sam sw: najpierw sieć → zawsze świeża wersja po scaleniu; bez sieci kopia z pamięci,
// - JS/CSS z numerem ?v=…: z pamięci od razu (numer zmienia się przy każdej zmianie, więc stara kopia się nie zawiesi),
// - obrazy i czcionki: z pamięci od razu + ciche odświeżenie w tle (następne otwarcie ma już nową wersję).
const CACHE = "wiedzmin-pomocnik-v23";
const SHELL = ["./", "./index.html", "./manifest.webmanifest"];
const IMG = /\.(?:webp|png|jpe?g|svg|gif|woff2?)$/i;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function store(req, res) {
  if (res && (res.ok || res.type === "opaque")) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
  }
  return res;
}

function networkFirst(req) {
  return fetch(req, { cache: "no-cache" })
    .then((res) => store(req, res))
    .catch(() =>
      caches.match(req).then((hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))
    );
}

function cacheFirst(req) {
  return caches.match(req).then((hit) => hit || fetch(req).then((res) => store(req, res)).catch(() => Response.error()));
}

function staleWhileRevalidate(req) {
  return caches.match(req).then((hit) => {
    const net = fetch(req).then((res) => store(req, res)).catch(() => null);
    return hit || net.then((r) => r || Response.error());
  });
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (sameOrigin && /\.(mp3|ogg)$/.test(url.pathname)) return; // audio: przeglądarka sama obsługuje zakresy bajtów
  if (!sameOrigin) {
    // czcionki Google: raz pobrane zostają w pamięci
    if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(staleWhileRevalidate(req));
    return;
  }
  if (req.mode === "navigate" || /\/(sw\.js|manifest\.webmanifest|index\.html)$/.test(url.pathname)) {
    e.respondWith(networkFirst(req));
  } else if (IMG.test(url.pathname)) {
    e.respondWith(staleWhileRevalidate(req));
  } else if (url.search.includes("v=")) {
    e.respondWith(cacheFirst(req));
  } else {
    e.respondWith(networkFirst(req));
  }
});
