// Garde le jeu pour jouer sans internet. Ne touche jamais aux sauvegardes (elles sont dans localStorage).
const CACHE='jinco-a2094ffda9',FICHIERS=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-pleine-512.png','icone-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('jinco-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
// la page : la derniere version en ligne, sinon (pas de reseau, ou plus de 6 secondes) celle gardee dans le telephone
const page=async()=>{const c=await caches.open(CACHE),vieux=await c.match('./'),neuf=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;await c.put('./',r.clone());return r});
  if(!vieux)return neuf;neuf.catch(()=>{});return Promise.race([neuf.catch(()=>vieux.clone()),new Promise(r=>setTimeout(()=>r(vieux.clone()),6000))])};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;
  if(e.request.mode==='navigate')e.respondWith(page());else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
