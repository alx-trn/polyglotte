/* Service worker : met l'app en cache pour un usage 100 % hors ligne. */
const V = "polyglotte-v23";
const CORE = ["./", "index.html", "content.js", "content-b1.js", "content-adv.js", "content-more-en.js", "content-more-es.js", "content-stories.js", "conj.js", "content-themes.js", "content-expr.js", "content-sounds.js", "content-tracks.js", "content-tracks2.js", "content-write.js", "content-c1.js", "plus-en1.js", "plus-es1.js", "plus-tr.js", "content-roles.js", "content-listen.js", "content-mock.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    // Réseau d'abord pour avoir les mises à jour, cache en secours hors ligne.
    e.respondWith(fetch(r, { cache: "no-cache" }).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("index.html"))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })));
  }
});

/* Rappels quotidiens : le serveur envoie un signal, le texte est composé ici à partir de la progression locale. */
self.addEventListener("push", e => {
  e.waitUntil((async () => {
    let m = {};
    try { const r = await (await caches.open("polyglotte-meta")).match("meta"); if (r) m = await r.json(); } catch (err) {}
    let title = "Polyglotte : c'est l'heure !", body = "Quelques minutes aujourd'hui suffisent pour progresser.";
    if (m.streak > 0) { title = `Série de ${m.streak} jour${m.streak > 1 ? "s" : ""} en jeu`; body = "Faites un exercice aujourd'hui pour ne pas la perdre."; }
    if (m.due > 0) body = `${m.due} élément${m.due > 1 ? "s" : ""} à réviser vous attend${m.due > 1 ? "ent" : ""}. ` + (m.streak > 0 ? "Gardez votre série !" : "C'est rapide, promis.");
    else if (m.next) body += ` Prochaine étape : « ${m.next} ».`;
    await self.registration.showNotification(title, { body, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "rappel", renotify: true, data: { url: "./" } });
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => { for (const c of cs) if ("focus" in c) return c.focus(); return clients.openWindow("./"); }));
});
