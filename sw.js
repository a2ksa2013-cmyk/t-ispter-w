const C='t-ispter-w-v17';
const LOCAL=['./','index.html','manifest.json','icon-192.png','xlsx.min.js','pdf-libs.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(LOCAL)).catch(()=>{}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return;
 const put=res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res};
 e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
