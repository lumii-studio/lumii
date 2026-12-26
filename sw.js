
const prefix='lumii:'+self.registration.scope+':',key=prefix+'1798244273673'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["./","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./Lumii_unsigned.shortcut","./manifest.webmanifest","./assets/index-BUWZwaTm.js","./assets/index-DHpEI8mT.css","./assets/zen-maru-BZoASmGE.ttf","./assets/characters/handwash.jpg","./assets/characters/lumii.png","./assets/characters/sneeze.jpg","./assets/characters/water.jpg","./assets/fonts/OFL.txt","./assets/fonts/zen-maru.ttf","./assets/quests/0.png","./assets/quests/1.png","./assets/quests/2.png"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith(prefix)&&x!==key).map(x=>caches.delete(x)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(key).then(async c=>(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)))}
