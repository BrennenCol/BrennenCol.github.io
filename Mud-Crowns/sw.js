// The free web version of Mud & Crowns has closed; the game lives on the App Store now.
// A browser that kept the old offline copy fetches this file, clears that copy, steps aside and reloads the page.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) { try { c.navigate(c.url); } catch (err) { } }
})()));
