const cache='eryndor-elden-v2'
self.addEventListener('install',event=>event.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 if(event.request.mode==='navigate')event.respondWith(fetch(event.request).then(res=>{
 if(!res.ok)throw Error()
 const copy=res.clone()
 caches.open(cache).then(c=>c.put('./',copy))
 return res
 }).catch(()=>caches.match('./')))
})
