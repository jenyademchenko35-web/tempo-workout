'use strict';
// This cache contains only public files, including every localized entry point.
const scope=self.registration.scope;
const prefix='tempo-workout@'+new URL(scope).pathname+':';
const cacheName=prefix+'d1e254111207ce46';
const resourceNames=["app.css?v=7dea5316144f","app.js?v=0d082e3cbf65","icons/apple-touch-icon.png","icons/tempo-192.png","icons/tempo-512.png","icons/tempo-maskable.png","index.html","manifest.webmanifest","ru/index.html","ru/manifest.webmanifest","en/index.html","en/manifest.webmanifest","uk/index.html","uk/manifest.webmanifest","de/index.html","de/manifest.webmanifest","es/index.html","es/manifest.webmanifest","fr/index.html","fr/manifest.webmanifest","pl/index.html","pl/manifest.webmanifest","pt/index.html","pt/manifest.webmanifest"];
const resources=new Set(resourceNames.map(name=>new URL(name,scope).href));
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll([...resources].map(url=>new Request(url,{cache:'reload'})));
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
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(!url.href.startsWith(scope))return;
  url.hash='';
  if(url.pathname.endsWith('/'))url.pathname+='index.html';
  if(url.pathname.endsWith('/index.html')||url.pathname.endsWith('manifest.webmanifest'))url.search='';
  const href=url.href;
  if(!resources.has(href))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const previous=await cache.match(href);
    if(previous)return previous;
    const response=await fetch(href);
    if(response.ok&&!response.redirected)await cache.put(href,response.clone());
    return response;
  })());
});
