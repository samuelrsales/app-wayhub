// Service Worker para Doe+ PWA
// Estrategia de cache segura para SPA com atualizacao de shell.

const CACHE_PREFIX = 'doe-plus-';
const APP_SHELL_ASSETS = ['/index.html', '/manifest.json'];

const getVersionFromServer = async () => {
  try {
    const res = await fetch('/_version.json', {
      cache: 'no-store',
      method: 'GET',
    });
    if (res.ok) {
      const data = await res.json();
      return data.version || 'v1';
    }
  } catch (error) {
    console.warn('[SW] Erro ao buscar versão:', error);
  }
  return 'v1';
};

const cacheNamePromise = getVersionFromServer().then((version) => {
  const cacheName = `${CACHE_PREFIX}${version}`;
  console.log('[SW] Cache version:', cacheName);
  return cacheName;
});

const getCacheName = () => cacheNamePromise;

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cacheName = await getCacheName();
      const cache = await caches.open(cacheName);
      console.log('[SW] Cache aberto:', cacheName);

      try {
        await cache.addAll(APP_SHELL_ASSETS);
      } catch (error) {
        console.warn('[SW] Alguns assets não puderam ser cacheados:', error);
      }
    })()
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const currentCacheName = await getCacheName();
      const cacheNames = await caches.keys();

      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== currentCacheName && cacheName.startsWith(CACHE_PREFIX)) {
            console.log('[SW] Deletando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })()
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname === '/_version.json' || url.pathname === '/sw.js') {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((response) => response || caches.match(event.request))
        .catch(() => caches.match(event.request))
    );
    return;
  }

  const isNavigationRequest =
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    event.request.headers.get('accept')?.includes('text/html');

  if (isNavigationRequest) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(event.request, { cache: 'no-store' });
          if (!response || response.status !== 200) {
            return response;
          }
          const cacheName = await getCacheName();
          const cache = await caches.open(cacheName);
          await cache.put('/index.html', response.clone());
          return response;
        } catch (error) {
          const cachedShell = await caches.match('/index.html');
          if (cachedShell) {
            return cachedShell;
          }
          throw error;
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(event.request);
      if (cachedResponse) {
        return cachedResponse;
      }

      const response = await fetch(event.request, { cache: 'default' }).catch(() => undefined);
      if (response) {
        if (response.status !== 200) {
          return response;
        }

        const cacheName = await getCacheName();
        const cache = await caches.open(cacheName);
        try {
          await cache.put(event.request, response.clone());
        } catch (error) {
          console.warn('[SW] Erro ao fazer cache:', error);
        }
        return response;
      }

      return caches.match(event.request);
    })()
  );
});

console.log('[SW] Service Worker Doe+ ativo');
