'use strict';
// Only the public application files go into this cache. Workout data stays in browser storage.
const prefix='tempo-workout@'+new URL(self.registration.scope).pathname+':';
const cacheName=prefix+'050452f04573be56';
const resourceNames=['index.html','manifest.webmanifest','icons/apple-touch-icon.png','icons/tempo-192.png','icons/tempo-512.png','icons/tempo-maskable.png'];
const resources=resourceNames.map(name=>new URL(name,self.registration.scope).href);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(resources.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const old=(await caches.keys()).filter(key=>key.startsWith(prefix)&&key!==cacheName);
    await Promise.all(old.map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  url.hash='';url.search='';
  const href=url.href===self.registration.scope?resources[0]:url.href;
  if(!resources.includes(href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const previous=await cache.match(href);
    if(href!==resources[0]&&previous)return previous;
    try{
      const result=await fetch(event.request);
      if(result.ok && !result.redirected){
        try{await cache.put(href,result.clone());}catch{}
        return result;
      }
      return previous||result;
    }catch{
      return previous||Response.error();
    }
  })());
});
