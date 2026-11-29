const V='bau-v1';
const CORE=['./','index.html','app.css','app.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','data/index.json','fonts/literata-latin-opsz-normal.woff2','fonts/literata-latin-opsz-italic.woff2','fonts/fraunces-latin-opsz-normal.woff2','fonts/atkinson-hyperlegible-latin-400-normal.woff2','fonts/atkinson-hyperlegible-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='bau-img').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url); if(e.request.method!=='GET') return;
  if(u.origin===location.origin){ // arquivos do app: cache primeiro, depois rede
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res})));
  } else if(u.hostname==='upload.wikimedia.org' && /\/thumb\//.test(u.pathname)){ // miniaturas: guarda as vistas
    e.respondWith(caches.open('bau-img').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque')c.put(e.request,res.clone());return res}))));
  }
});
