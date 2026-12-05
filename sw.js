/* LearnCode Hub offline support.
   Pages: network first, fall back to the cached copy (then the home page).
   Static files: cache first, refreshed in the background.
   Bump VERSION whenever the precache list changes. */
const VERSION = "lch-v1";
const BASE = new URL("./", self.location).pathname;
const CORE = [
  "", "index.html", "404.html",
  "python/", "javascript/", "c/", "cpp/", "java/",
  "challenges/", "quiz/", "projects/", "bn/", "bn/quiz/",
  "styles.css", "site.js", "app.js", "data.js", "visuals.js", "runner.js",
  "challenges/challenges.js", "favicon.svg", "icon-192.png", "icon-512.png", "manifest.webmanifest"
].map(p => BASE + p);

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c =>
    // Add one by one so a single missing file does not break the install.
    Promise.all(CORE.map(u => c.add(u).catch(() => {})))
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;

  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(r => r || caches.match(BASE))));
    return;
  }

  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  }));
});
