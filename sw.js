/* Saves the whole game on the device so it opens with no internet. Bump V when any file changes. */
const V='snipe-15',F=['./','index.html','manifest.webmanifest','icon.png','icons/180.png','icons/192.png','icons/512.png','fonts/andika-latin-400-normal.woff2','fonts/andika-latin-700-normal.woff2','fonts/grenze-gotisch-latin-700-normal.woff2',...['index.json','b.mp3','p.mp3','c.mp3','f.mp3','s.mp3','g.mp3','u.mp3','b3.mp3','p3.mp3','c3.mp3','f3.mp3','s3.mp3','b2.mp3','p2.mp3','c2.mp3','f2.mp3','s2.mp3'].map(f=>'v15/'+f)];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('snipe-')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 /* the page itself comes fresh when online; everything else comes from the saved copy */
 if(r.mode=='navigate')e.respondWith(fetch(r).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r).then(h=>h||fetch(r)))});
