const V='sabichao-v12';
const CORE=['./','index.html','app.css','app.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','fonts/literata-latin-opsz-normal.woff2','fonts/atkinson-hyperlegible-latin-400-normal.woff2','fonts/atkinson-hyperlegible-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='sabichao-img').map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(cs=>Promise.all(cs.map(c=>c.navigate(c.url).catch(()=>{}))))))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    // fontes e ícones: cache primeiro; páginas, código e dados: rede primeiro (cache só sem internet)
    if(/\/(fonts|icons|lib)\//.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return}
    e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match(e.request,{ignoreSearch:false}).then(r=>r||caches.match(e.request,{ignoreSearch:true}))));
  } else if((u.hostname==='upload.wikimedia.org'&&/\/thumb\//.test(u.pathname))||/^(images\.metmuseum\.org|www\.artic\.edu|api\.nga\.gov|iiif\.micr\.io|lh3\.googleusercontent\.com)$/.test(u.hostname)){
    e.respondWith(caches.open('sabichao-img').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==='opaque')c.put(e.request,res.clone());return res}))));
  }
});
