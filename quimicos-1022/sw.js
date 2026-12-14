// Service worker: guarda la app para que funcione sin internet.
// Al publicar una versión nueva, cambia el número de CACHE.
var CACHE='quimicos-2.3';
var ARCHIVOS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
  'xlsx.full.min.js','JsBarcode.all.min.js','html5-qrcode.min.js','pdf.min.js','pdf.worker.min.js','msal-browser.min.js',
  'nunito-latin-wght-normal.woff2','nunito-latin-wght-italic.woff2','barlow-condensed-latin-600-normal.woff2','barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARCHIVOS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  var u=new URL(e.request.url);if(u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // Primero internet (para recibir actualizaciones), si no hay, la copia guardada.
    e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(CACHE).then(function(c){c.put('index.html',cp)});return r}).catch(function(){return caches.match('index.html')}));
    return;
  }
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}));
});
