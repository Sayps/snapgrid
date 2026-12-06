// SnapGrid Service Worker - Offline Support & Caching
// Auto-generated, do not edit directly

const CACHE_NAME = 'snapgrid-v1';
const STATIC_ASSETS = [
  '/',
  '/photobooth/',
  '/manifest.webmanifest',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

const CACHE_STRATEGIES = {
  // Cache first for static assets
  static: ['/icons/', '/_astro/', '/fonts/', '/images/'],
  // Network first for HTML pages
  html: ['/photobooth/', '/blog/', '/layouts/'],
  // Stale while revalidate for API calls
  api: ['/api/']
};

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;
  
  // Skip cross-origin requests
  if (url.origin !== location.origin) return;
  
  // Determine strategy based on path
  let strategy = 'networkFirst';
  for (const [key, paths] of Object.entries(CACHE_STRATEGIES)) {
    if (paths.some(p => url.pathname.startsWith(p))) {
      strategy = key;
      break;
    }
  }
  
  event.respondWith(handleRequest(event.request, strategy));
});

async function handleRequest(request, strategy) {
  const cache = await caches.open(CACHE_NAME);
  
  switch (strategy) {
    case 'static':
      // Cache first
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      } catch (err) {
        return new Response('Offline', { status: 503 });
      }
    
    case 'html':
      // Network first, fallback to cache
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      } catch (err) {
        const cached = await cache.match(request);
        if (cached) return cached;
        return new Response('Offline', { status: 503 });
      }
    
    case 'api':
      // Stale while revalidate
      const cachedResponse = await cache.match(request);
      const fetchPromise = fetch(request)
        .then(response => {
          if (response.ok) cache.put(request, response.clone());
          return response;
        })
        .catch(() => cachedResponse);
      return cachedResponse || fetchPromise;
    
    default:
      // Network first
      try {
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      } catch (err) {
        const cached = await cache.match(request);
        if (cached) return cached;
        return new Response('Offline', { status: 503 });
      }
  }
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'save-strip') {
    event.waitUntil(syncStrips());
  }
});

async function syncStrips() {
  // Queue strips saved offline for later sync
  const db = await openDB();
  const strips = await db.getAll('pending-strips');
  for (const strip of strips) {
    try {
      await fetch('/api/save-strip', {
        method: 'POST',
        body: JSON.stringify(strip)
      });
      await db.delete('pending-strips', strip.id);
    } catch (err) {
      console.log('Sync failed, will retry later');
    }
  }
}

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('SnapGridOffline', 1);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('pending-strips')) {
        db.createObjectStore('pending-strips', { keyPath: 'id', autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Push notifications (future)
self.addEventListener('push', (event) => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icons/icon-192x192.png',
      badge: '/icons/icon-72x72.png',
      data: data.url
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data || '/photobooth/')
  );
});