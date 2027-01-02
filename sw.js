// Lets the app open without signal. Data and login always go to the network.
const C = 'fitness-club-23'
const SHELL = ['./', 'app.css', 'app.js', 'meals.js', 'dishes.js', 'pantry.js', 'run.js', 'voice.js', 'voice.mp3', 'auth.js', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'serif.woff2', 'script.woff2', ...[400, 500, 600, 700, 800].map((w) => `dm-${w}.woff2`)]
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL))) })
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== C).map((n) => caches.delete(n)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin || /^\/(api)\//.test(u.pathname)) return
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); caches.open(C).then((c) => c.put(e.request, k)) } return r }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
})
