const CACHE_NAME = "bubina-livada-v1";
const APP_FILES = [
  "./",
  "./index.html",
  "./main-dishes.html",
  "./soup-and-sauces.html",
  "./desserts.html",
  "./all-recipes.html",
  "./recipe.html",
  "./about.html",
  "./shopping-list.html",
  "./css/style.css",
  "./js/app.js",
  "./js/recipes-data.js",
  "./js/translations.js",
  "./manifest.webmanifest",
  "./images/home-table.jpg",
  "./images/favicon.svg",
  "./images/coat-of-arms-serbia.svg",
  "./images/meadow-wheat.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match(event.request).then((cached) => {
      if (cached) return cached;
      if (event.request.mode === "navigate") {
        const page = new URL(event.request.url).pathname.split("/").pop() || "index.html";
        return caches.match(`./${page}`).then((shell) => shell || caches.match("./index.html"));
      }
      return undefined;
    }))
  );
});