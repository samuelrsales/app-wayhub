// Service Worker para Doe+ PWA
// Implementação simples para cache e offline

const CACHE_NAME = 'doe-plus-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Instalar o Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Cache aberto');
      return cache.addAll(ASSETS_TO_CACHE).catch((error) => {
        console.warn('[SW] Alguns assets não puderam ser cacheados:', error);
      });
    })
  );
  self.skipWaiting();
});

// Ativar o Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Cache antigo removido:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Estratégia: Network First para HTML/JS, Cache First para assets estáticos
self.addEventListener('fetch', (event) => {
  // Ignorar não-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Ignorar requisições de chrome-extension ou dados locais não-HTTP
  if (!event.request.url.startsWith('http://') && !event.request.url.startsWith('https://')) {
    return;
  }

  const url = new URL(event.request.url);

  // Para HTML e JS, prefere rede (network-first)
  if (url.pathname.includes('.html') || url.pathname.includes('.js')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200) {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            try {
              cache.put(event.request, responseToCache);
            } catch (e) {
              console.warn('[SW] Erro ao fazer cache:', e);
            }
          });
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Para outros assets, prefere cache
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request)
        .then((response) => {
          if (!response || response.status !== 200) {
            return response;
          }

          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            try {
              cache.put(event.request, responseToCache);
            } catch (e) {
              console.warn('[SW] Erro ao fazer cache:', e);
            }
          });

          return response;
        })
        .catch(() => caches.match(event.request))
    );
  );
});

console.log('[SW] Service Worker Doe+ ativo');
