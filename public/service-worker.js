const CACHE_NAME = 'ztm-job-board-v1';

// Add all important files you want cached for offline use
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/offline.html',          // Optional fallback page, create and add this
  '/styles/main.css',       // Replace with your actual CSS path(s)
  '/scripts/main.js',       // Replace with your actual JS path(s)
  // Add more assets like images, fonts etc.
];

// Install event - cache necessary resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting(); // Activate worker immediately
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim(); // Take control of all clients ASAP
});

// Fetch event - respond with cache, fallback to network, then offline page
self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') {
    // Handle navigation requests: respond with cached page or fallback
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/offline.html'))
    );
  } else {
    // For other requests: cache-first strategy
    event.respondWith(
      caches.match(event.request).then(response => {
        return (
          response ||
          fetch(event.request).then(networkResponse => {
            // Update cache with new network response
            return caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, networkResponse.clone());
              return networkResponse;
            });
          })
        );
      })
    );
  }
});
