/* Service worker ringkas: membolehkan app dipasang. Tiada cache supaya data sentiasa terkini. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
