// Replace only this app's static cache. No reload of an active lesson or draft.
const PREFIX = 'deutsch-klasse6-';
const CACHE = PREFIX + 'device-ee3d68c0ee2a';
const ASSETS = ["./family-config.js", "./family-learning.js", "./family-adapter.js", "./family-map.js", "./", "./index.html", "./manifest.webmanifest","./install.webmanifest", "./css/app.css", "./js/check.js", "./js/store.js", "./js/app.js", "./js/data/base.js", "./js/data/lessons-01-03.js", "./js/data/lessons-04-06.js", "./js/data/lessons-07-09.js", "./js/data/lessons-10-12.js", "./js/data/texts.js", "./js/data/writing-oral.js", "./js/data/exams.js", "./icons/favicon.svg", "./icons/favicon-32.png", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./family-learning-v3.js?v=f7f95edbed45", "./vendor/jsQR-1.4.0.js"];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Only application resources are replaced. IndexedDB and localStorage stay intact.
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    // Online scripts must respect version changes; the previous ignoreSearch
    // cache-first rule silently served v2 instead of the QR-capable v3 client.
    if(request.mode==='navigate'||url.pathname.endsWith('.js')){
      if(request.mode!=='navigate'){
        const hit=await cache.match(request);if(hit&&url.search)return hit;
      }
      const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),4000);
      try{
        if(!self.navigator.onLine)throw Error('offline');
        const response=await fetch(request,{signal:abort.signal,cache:'no-cache'});
        if(response.ok)return response;
      }catch{}finally{clearTimeout(timer);}
      return await cache.match(request,{ignoreSearch:true})||(request.mode==='navigate'?cache.match('./index.html'):Response.error());
    }
    return await cache.match(request,{ignoreSearch:true})||fetch(request);
  })());
});
