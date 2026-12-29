// Réseau d'abord (3 secondes au plus), sinon la copie gardée sur l'appareil : l'app s'ouvre donc même pendant une coupure.
const C='alazbakeya-1',F=['./','index.html','style.css','config.js','firebase.js','outils.js','app.js','manifest.json','manrope.woff2','marcellus.woff2','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('alazbakeya')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x});
 const loc=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):undefined));
 e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>loc().then(x=>x||net)))});
