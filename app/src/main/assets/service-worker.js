/* Kulkas Virtual: cache model/runtime resources only after successful network fetch.
   First-party shell assets use network-first to prevent stale code bypassing AI gate. */
const SHELL_CACHE='kulkas-shell-v2-required-minilm';
const AI_CACHE='kulkas-minilm-assets-v2';
const SHELL=['./','./index.html','./style.css?v=2-required-minilm',
  './app.js?v=2-required-minilm','./catalog.json',
  './icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install', event=>event.waitUntil(
  caches.open(SHELL_CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())
));
self.addEventListener('activate', event=>event.waitUntil(
  caches.keys().then(keys=>Promise.all(keys.filter(k=>
    k.startsWith('kulkas-') && k!==SHELL_CACHE && k!==AI_CACHE
  ).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
function isModelAsset(url){
 if(url.protocol!=='https:')return false;
 const host=url.hostname.toLowerCase();
 return host==='cdn.jsdelivr.net' || host==='huggingface.co' ||
   host.endsWith('.huggingface.co') || host==='hf.co' ||
   host.endsWith('.hf.co');
}
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 if(url.origin===self.location.origin){
   event.respondWith((async()=>{
     try{const response=await fetch(event.request);
       if(response.ok){const copy=response.clone();event.waitUntil(
         caches.open(SHELL_CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{}));}
       return response;
     }catch(err){const cached=await caches.match(event.request);
       if(cached)return cached;
       throw err;
     }
   })());
 }else if(isModelAsset(url)){
   // Cache remote runtime, tokenizer, WASM and model weights after network success.
   // The model itself also uses Transformers.js's built-in browser cache.
   event.respondWith((async()=>{
     const cache=await caches.open(AI_CACHE);
     const cached=await cache.match(event.request);
     if(cached)return cached;
     const response=await fetch(event.request);
     if(response.ok || response.type==='opaque'){
       const copy=response.clone();event.waitUntil(cache.put(event.request,copy).catch(()=>{}));
     }
     return response;
   })());
 }
});
