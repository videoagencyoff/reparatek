'use strict';

const CACHE_NAME = 'reparatek-shell-v14';
const APP_SHELL = [
  './index.html',
  './a-propos.html',
  './reprise.html',
  './reconditionne.html',
  './reparatek-logo.svg',
  './contact.html',
  './devis.html',
  './styles.css',
  './data.js',
  './home-search.js',
  './app.js',
  './pdf.js',
  './site-features.js',
  './pages.js',
  './reprise.js',
  './reconditionne.js',
  './contact.js',
  './manifest.webmanifest',
  './pwa-icon.svg',
  './assets/hero-repair.webp',
  './assets/phone-repair.webp',
  './assets/tablet-repair.webp',
  './assets/phone-reset.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('reparatek-shell-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }
          return response;
        } catch (error) {
          const cachedPage = await caches.match(request, { ignoreSearch: true });
          const homePage = cachedPage || await caches.match('./index.html');
          if (homePage) return homePage;
          throw error;
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    })()
  );
});
