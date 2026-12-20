// Bump VERSION whenever you upload a new index.html so phones pick up the update.
const VERSION = "sd-v6";
const SHELL = ["./", "index.html", "firebase-config.js", "manifest.webmanifest", "icons/logo.svg", "icons/icon-192.png", "icons/icon-512.png"];
const CDN = ["www.gstatic.com", "fonts.gstatic.com", "fonts.googleapis.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // own files: network first, cache fallback (works offline)
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
  } else if (CDN.includes(u.hostname)) {
    // Firebase SDK + fonts: cache first
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
      return res;
    })));
  }
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    if (e.action === "restart" && cs[0]) cs[0].postMessage("restart");
    if (e.action === "dismiss") return;
    return cs.length ? cs[0].focus() : self.clients.openWindow("./");
  }));
});
