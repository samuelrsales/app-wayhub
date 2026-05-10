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

// Estratégia: Cache First, falling back to Network
// Se falhar, tenta rede. Se rede falhar, tenta cache.
self.addEventListener('fetch', (event) => {
  // Ignorar não-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        // Retorna do cache
        return response;
      }

      return fetch(event.request)
        .then((response) => {
          // Valida a resposta
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clona e faz cache
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return response;
        })
        .catch(() => {
          // Se fetch falhar, tenta cache novamente
          return caches.match(event.request);
        });
    })
  );
});

console.log('[SW] Service Worker Doe+ ativo');
