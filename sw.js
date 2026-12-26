// アプリの画面を端末に保存して、ネットなしで開けるようにする。
// 画面を直したら C の番号を上げる。図のデータは別に保存しているので消えない。
const C='set-offense-2';
const FILES=["./", "index.html", "cloud.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "barlow-500.woff2", "barlow-600.woff2", "barlow-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('set-offense-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
