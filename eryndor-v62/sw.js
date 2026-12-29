const prefix = 'eryndor-v62-'
const cache = prefix + '418e87f2'
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(cache)
  const response = await fetch('./', { cache: 'reload' })
  if (!response.ok) throw Error('Falha ao carregar a vila')
  await c.put('./', response)
  await c.addAll(['./efeitos.js','./temas.js'].map(path => new Request(new URL(path,self.location),{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== cache) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  if (["efeitos.js","temas.js"].some(f=>e.request.url===new URL(f,self.location).href)){ e.respondWith(caches.open(cache).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));return }
  if (e.request.mode !== 'navigate') return
  const path = new URL(e.request.url).pathname
  if (![new URL('./', self.location).pathname, new URL('index.html', self.location).pathname].includes(path)) return
  e.respondWith((async () => {
    try {
      const result = await fetch(e.request)
      if (result.ok) return result
    } catch {}
    return (await caches.open(cache)).match('./')
  })())
})
