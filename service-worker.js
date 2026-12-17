const CACHE = "marketprice-v1.3.6";
const ARCHIVOS = [
  "./", 
  "./index.html",
  "./views/calculadora.html", 
  "./views/productos.html",
  "./views/configuracion.html", 
  "./views/informacion.html",
  "./data/products.js",
  "./css/base.css", 
  "./css/splash.css", 
  "./css/header.css",
  "./css/menu.css", 
  "./css/calculadora.css", 
  "./css/productos.css", 
  "./css/barra.css",
  "./js/calculadora.js", 
  "./js/productos.js",
  "./js/menu.js", 
  "./js/main.js",
  "./manifest.json", 
  "./icons/Icon.png", 
  "./img/default.png",
  "https://unpkg.com/lucide@latest"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});