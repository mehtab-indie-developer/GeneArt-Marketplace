const CACHE_NAME='geneart-vibeedit-v39';
const APP_FILES=['./','./index.html','./vibeedit.css?v=31','./vibeedit-theme.css?v=1','./vibeedit.js?v=34','./manifest.webmanifest','../assets/features/cards/vibeedit.webp','../assets/branding/geneart-logo.webp','./hero-studio.svg','./intro-backdrop.svg','./vibeedit-loader-art.svg'];
self.addEventListener('install',event=>{
 event.waitUntil(
  caches.open(CACHE_NAME).then(async cache=>{
   await Promise.all(APP_FILES.map(async path=>{
    try{await cache.add(path);}
    catch(error){console.warn('[VibeEdit SW] Cache skipped:',path,error);}
   }));
  }).then(()=>self.skipWaiting())
 );
});
self.addEventListener('activate',event=>{
 event.waitUntil(
  caches.keys()
   .then(keys=>Promise.all(keys.filter(key=>key.startsWith('geneart-vibeedit-')&&key!==CACHE_NAME).map(key=>caches.delete(key))))
   .then(()=>self.clients.claim())
 );
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith(
   fetch(req)
    .then(response=>{
     const copy=response.clone();
     caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));
     return response;
    })
    .catch(()=>caches.match('./index.html'))
  );
  return;
 }
 event.respondWith(
  caches.match(req).then(cached=>cached||fetch(req).then(response=>{
   if(response.ok){
    const copy=response.clone();
    caches.open(CACHE_NAME).then(cache=>cache.put(req,copy));
   }
   return response;
  }))
 );
});