'use strict';
const CACHE_NAME='artora-offline-shell-v25';
const APP_SHELL=[
 './welcome.html','./welcome.css','./index.html','./artora.css','./artora.js',
 './artora-ai.js','./manifest.webmanifest','./assets/artora-handpainted-splash.svg',
 './assets/splash-image/part-01.txt',
 './assets/splash-image/part-02.txt',
 './assets/splash-image/part-03.txt',
 './assets/splash-image/part-04.txt',
 './assets/splash-image/part-05.txt',
 './assets/splash-image/part-06.txt',
 './assets/splash-image/part-07.txt',
 './assets/splash-image/part-08.txt',
 './assets/splash-image/part-09.txt',
 './assets/splash-image/part-10.txt',
 './assets/splash-image/part-11a.txt',
 './assets/splash-image/part-11b.txt',
 './assets/splash-image/part-11c.txt',
 './assets/splash-image/part-11d.txt',
 './assets/splash-image/part-12.txt',
 '../assets/features/cards/artora.svg?v=20261212-neon-brand-05',
 './templates/artora-tools-showcase.svg','./templates/channel-banner.svg',
 './templates/poster-a4.svg','./templates/product-ad.svg','./templates/social-post.svg',
 './templates/story-vertical.svg','./templates/ui-dashboard.svg','./templates/ui-ecommerce.svg',
 './templates/ui-login.svg','./templates/ui-mobile-app.svg','./templates/youtube-gaming.svg',
 './templates/youtube-reaction.svg','./templates/youtube-tech-review.svg',
 './templates/youtube-thumbnail.svg','./templates/youtube-tutorial.svg','./templates/youtube-vlog.svg'
];
self.addEventListener('install',event=>{
 event.waitUntil((async function(){
  const cache=await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL.map(path=>new Request(new URL(path,self.registration.scope).href,{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async function(){
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('artora-offline-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 const scopePath=new URL(self.registration.scope).pathname;
 const logoPath=new URL('../assets/features/cards/artora.svg',self.registration.scope).pathname;
 if(!url.pathname.startsWith(scopePath)&&url.pathname!==logoPath)return;

 event.respondWith((async function(){
  const cache=await caches.open(CACHE_NAME);
  const isNavigation=request.mode==='navigate';

  // Always ask the live site first. A cached HTML shell must not trap users
  // on an old launcher/editor after a deployment.
  try{
   const response=await fetch(new Request(request,{cache:'reload'}));
   if(response&&response.ok){
    await cache.put(request,response.clone());
   }
   return response;
  }catch(error){
   // Offline fallback: use the saved app shell for navigation, or an exact
   // / query-insensitive cached asset for previously opened editor resources.
   if(isNavigation){
    const fallback=(url.pathname.endsWith('/welcome.html')||url.pathname.endsWith('/welcome'))
     ?new URL('./welcome.html',self.registration.scope).href
     :new URL('./index.html',self.registration.scope).href;
    const shell=await cache.match(fallback);
    if(shell)return shell;
   }
   const cached=await cache.match(request)||await cache.match(request,{ignoreSearch:true});
   if(cached)return cached;
   return new Response('This Artora file is not cached yet. Open Artora once while connected so it can be saved for offline use.',{
    status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}
   });
  }
 })());
});