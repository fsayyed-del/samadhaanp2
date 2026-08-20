// ============================================================================
// Alliance Field Forms - Service Worker
// App Shell precaching & offline-first asset strategy
// ============================================================================

const CACHE_NAME = 'aff-app-shell-v1';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/favicon.ico',
];

// Install: Precache core app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }),
  );
  self.skipWaiting();
});

// Activate: Clean up previous cache versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// Fetch: Stale-while-revalidate for static assets, network-only for API calls
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // NEVER cache API or sensitive endpoints in HTTP cache (IndexedDB is our transactional offline store)
  if (url.pathname.startsWith('/api') || url.pathname.startsWith('/v1') || request.method !== 'GET') {
    return;
  }

  // Next.js static files and pages: Cache first with network fallback
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch background update for cache freshness
        fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(request, networkResponse));
            }
          })
          .catch(() => {
            // Offline - no action needed, served from cache
          });
        return cachedResponse;
      }

      return fetch(request)
        .then((response) => {
          // Cache successful GET responses for app pages and scripts
          if (
            response &&
            response.status === 200 &&
            (request.destination === 'document' ||
              request.destination === 'script' ||
              request.destination === 'style' ||
              request.destination === 'image')
          ) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return response;
        })
        .catch(() => {
          // If navigation request fails offline, fallback to root page
          if (request.mode === 'navigate') {
            return caches.match('/');
          }
          return new Response('Network offline', { status: 503, statusText: 'Offline' });
        });
    }),
  );
});
