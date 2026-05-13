// Service Worker para Doe+ PWA
// Implementação com versionamento automático para cache-busting

let CACHE_NAME = 'doe-plus-v1';

// Busca a versão dinamicamente no boot
const getVersionFromServer = async () => {
  try {
    const res = await fetch('/_version.json', { 
      cache: 'no-store',
      method: 'GET'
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

// Atualiza o nome do cache com a versão
const initVersion = async () => {
  const version = await getVersionFromServer();
  CACHE_NAME = `doe-plus-${version}`;
  console.log('[SW] Cache version:', CACHE_NAME);
};

initVersion();

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Instalar o Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Aguarda a versão ser inicializada
      const version = await getVersionFromServer();
      const cacheName = `doe-plus-${version}`;

      const cache = await caches.open(cacheName);
      console.log('[SW] Cache aberto:', cacheName);

      try {
        await cache.addAll(ASSETS_TO_CACHE);
      } catch (error) {
        console.warn('[SW] Alguns assets não puderam ser cacheados:', error);
      }
    })()
  );
  self.skipWaiting();
});

// Ativar o Service Worker
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Busca a versão atual
      const version = await getVersionFromServer();
      const currentCacheName = `doe-plus-${version}`;

      // Lista todos os caches
      const cacheNames = await caches.keys();

      // Deleta caches antigos (que não correspondem à versão atual)
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== currentCacheName && cacheName.startsWith('doe-plus-')) {
            console.log('[SW] Deletando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })()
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

  // Para arquivo de versão, sempre busca da rede
  if (url.pathname === '/_version.json') {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
        .then((response) => response || caches.match(event.request))
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Para HTML e JS, prefere rede (network-first)
  if (url.pathname.includes('.html') || url.pathname.includes('.js')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' })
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

  // Para outros assets (CSS, imagens, fontes, JSON), prefere cache
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request, { cache: 'default' })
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
