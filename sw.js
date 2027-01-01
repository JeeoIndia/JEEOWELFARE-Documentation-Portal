const CACHE_NAME="jeeo-welfare-pwa-v7";
const BASE="/JEEOWELFARE-Documentation-Portal/";
const CORE=[BASE,BASE+"index.html",BASE+"offline.html",BASE+"assets/css/style.css",BASE+"assets/js/app.js",BASE+"assets/images/jeeo-logo.svg",BASE+"assets/images/donation-upi-qr.svg",BASE+"assets/icons/icon-192.svg",BASE+"assets/icons/icon-512.svg",BASE+"manifest.webmanifest"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("jeeo-welfare-pwa-")&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;event.respondWith(fetch(req).then(response=>{if(response&&response.status===200){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(req,copy))}return response}).catch(()=>caches.match(req).then(cached=>cached|| (req.mode==="navigate"?caches.match(BASE+"offline.html"):Response.error()))))});
